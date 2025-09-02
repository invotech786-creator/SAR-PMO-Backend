import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import os from 'os';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default class TimetableExporter {


    async exportToFormat(projectData, format, options = {}) {
        const tmpDir = os.tmpdir();
        const inputPath = path.join(tmpDir, `export_input_${Date.now()}.xml`);
        const outputPath = path.join(tmpDir, `export_output_${Date.now()}.${format.toLowerCase()}`);

        try {
            const xmlData = projectData.rawXml;
            fs.writeFileSync(inputPath, xmlData);

            // Setup Java paths
            const javaDir = path.join(__dirname);
            const libPath = path.join(__dirname, 'lib', '*');

            let command;

            switch (format.toLowerCase()) {
                case 'mpp': {
                    command = `java -cp "${libPath}" org.mpxj.sample.MpxjConvert "${inputPath}" "${outputPath}"`;
                    break;
                } case 'mpx':
                    command = `java -cp "${libPath}" org.mpxj.sample.MpxjConvert "${inputPath}" "${outputPath}"`;
                    break;
                case 'xer':
                    command = `java -cp "${libPath}" org.mpxj.sample.MpxjConvert "${inputPath}" "${outputPath}"`;
                    break;
                case 'xml':
                    return xmlData;
                case 'csv':
                    return await this.exportToCSV(projectData, options);

                case 'xlsx':
                case 'xls':
                    return await this.exportToExcel(projectData, format, options);

                default:
                    throw new Error(`Unsupported export format: ${format}`);
            }

            if (command) {
                await execAsync(command, {
                    cwd: javaDir
                });

                // Wait for file system sync
                await new Promise(resolve => setTimeout(resolve, 200));

                if (!fs.existsSync(outputPath)) {
                    throw new Error(`Export file was not created: ${outputPath}`);
                }

                const fileBuffer = fs.readFileSync(outputPath);

                // Cleanup
                this.cleanupFile(inputPath);
                this.cleanupFile(outputPath);

                return fileBuffer;
            }
        } catch (error) {
            this.cleanupFile(inputPath);
            this.cleanupFile(outputPath);
            throw new Error(`Export failed: ${error.message}`);
        }
    }

    async exportToCSV(projectData, options = {}) {
        const tasks = projectData.tasks || [];
        const requiredTasksColumns = this.getRequiredTaskColumns(tasks);

        const csvString = Papa.unparse(requiredTasksColumns, {
            header: true,
            delimiter: options.delimiter || ','
        });
        return Buffer.from(csvString, 'utf8');
    }


    async exportToExcel(projectData, format, options = {}) {
        const tasks = projectData.tasks || [];
        const requiredTasksColumns = this.getRequiredTaskColumns(tasks);

        const wb = XLSX.utils.book_new();

        if (requiredTasksColumns.length) {
            const ws = XLSX.utils.json_to_sheet(requiredTasksColumns);
            XLSX.utils.book_append_sheet(wb, ws, 'Tasks');
        }

        const buffer = XLSX.write(wb, {
            bookType: format.toLowerCase(),
            type: 'buffer',
            ...options
        });
        return buffer;
    }

    getRequiredTaskColumns(tasks) {
        return tasks.map(task => {
            const {
                predecessors,
                successors,
                leveling_can_split,
                level_assignments,
                leveling_delay_units,
                summary,
                type,
                fixed_cost_accrual,
                recalc_outline_codes,
                expanded,
                ...rest } = task;
            return rest;
        });
    }














    /**
     * Clean up temporary files
     */
    cleanupFile(filePath) {
        try {
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
                console.log(`Cleaned up: ${filePath}`);
            }
        } catch (error) {
            console.warn(`Failed to cleanup ${filePath}:`, error.message);
        }
    }
}