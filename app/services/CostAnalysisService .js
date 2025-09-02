import Timetable from "../models/Timetable.js";

class CostAnalysisService {

    /**
     * Get actual and baseline costs grouped by year-month for a specific project
     */
    async getCostsByYearMonth(projectId, options = {}) {
        try {
            const { startDate, endDate, groupBy = 'start' } = options;

            // Get the latest timetable for the project
            const latestTimetable = await Timetable.findOne({ projectId })
                .sort({ created_at: -1 });

            if (!latestTimetable || !latestTimetable.tasks) {
                return [];
            }

            // Build match conditions for date filtering
            const matchConditions = { projectId };
            if (startDate || endDate) {
                matchConditions[`tasks.${groupBy}`] = {};
                if (startDate) matchConditions[`tasks.${groupBy}`].$gte = new Date(startDate);
                if (endDate) matchConditions[`tasks.${groupBy}`].$lte = new Date(endDate);
            }

            // MongoDB aggregation pipeline
            const pipeline = [
                // Match the latest timetable for project
                { $match: { _id: latestTimetable._id } },

                // Unwind tasks array
                { $unwind: '$tasks' },

                // Match date conditions if provided
                ...(Object.keys(matchConditions).length > 1 ? [{ $match: matchConditions }] : []),

                // Filter out tasks without date fields (more inclusive for cost fields)
                {
                    $match: {
                        [`tasks.${groupBy}`]: { $exists: true, $ne: null }
                    }
                },

                // Group by year-month
                {
                    $group: {
                        _id: {
                            year: { $year: `$tasks.${groupBy}` },
                            month: { $month: `$tasks.${groupBy}` }
                        },
                        totalActualCost: { $sum: { $ifNull: ['$tasks.actual_cost', 0] } },
                        totalBaselineCost: { $sum: { $ifNull: ['$tasks.baseline_cost', 0] } },
                        totalCost: { $sum: { $ifNull: ['$tasks.cost', 0] } },
                        totalRemainingCost: { $sum: { $ifNull: ['$tasks.remaining_cost', 0] } },
                        taskCount: { $sum: 1 },
                        avgPercentComplete: { $avg: '$tasks.percent_complete' },
                        completedTasks: {
                            $sum: { $cond: [{ $eq: ['$tasks.percent_complete', 100] }, 1, 0] }
                        }
                    }
                },

                // Add calculations and formatting
                {
                    $addFields: {
                        yearMonth: {
                            $concat: [
                                { $toString: '$_id.year' },
                                '-',
                                {
                                    $cond: {
                                        if: { $lt: ['$_id.month', 10] },
                                        then: { $concat: ['0', { $toString: '$_id.month' }] },
                                        else: { $toString: '$_id.month' }
                                    }
                                }
                            ]
                        },
                        costVariance: { $subtract: ['$totalActualCost', '$totalBaselineCost'] },
                        costVariancePercent: {
                            $cond: {
                                if: { $eq: ['$totalBaselineCost', 0] },
                                then: 0,
                                else: {
                                    $multiply: [
                                        {
                                            $divide: [
                                                { $subtract: ['$totalActualCost', '$totalBaselineCost'] },
                                                '$totalBaselineCost'
                                            ]
                                        },
                                        100
                                    ]
                                }
                            }
                        },
                        costEfficiency: {
                            $cond: {
                                if: { $eq: ['$totalActualCost', 0] },
                                then: 0,
                                else: {
                                    $multiply: [
                                        { $divide: ['$totalBaselineCost', '$totalActualCost'] },
                                        100
                                    ]
                                }
                            }
                        },
                        recoveryCost: {
                            $cond: {
                                if: { $gt: ['$totalActualCost', '$totalBaselineCost'] },
                                then: { $subtract: ['$totalActualCost', '$totalBaselineCost'] },
                                else: 0
                            }
                        }
                    }
                },

                // Sort by year-month
                { $sort: { '_id.year': 1, '_id.month': 1 } },

                // Project final structure
                {
                    $project: {
                        _id: 0,
                        year: '$_id.year',
                        month: '$_id.month',
                        yearMonth: 1,
                        totalActualCost: { $round: ['$totalActualCost', 2] },
                        totalBaselineCost: { $round: ['$totalBaselineCost', 2] },
                        totalCost: { $round: ['$totalCost', 2] },
                        totalRemainingCost: { $round: ['$totalRemainingCost', 2] },
                        costVariance: { $round: ['$costVariance', 2] },
                        costVariancePercent: { $round: ['$costVariancePercent', 2] },
                        costEfficiency: { $round: ['$costEfficiency', 2] },
                        recoveryCost: { $round: ['$recoveryCost', 2] },
                        taskCount: 1,
                        completedTasks: 1,
                        avgPercentComplete: { $round: ['$avgPercentComplete', 1] },
                        completionRate: {
                            $round: [{ $divide: ['$completedTasks', '$taskCount'] }, 3]
                        }
                    }
                }
            ];

            const result = await Timetable.aggregate(pipeline);
            return result;

        } catch (error) {
            console.error('Cost analysis by year-month failed:', error);
            return [];
        }
    }

    /**
     * Get comprehensive cost summary for a project
     */
    async getCostSummary(projectId) {
        try {
            const latestTimetable = await Timetable.findOne({ projectId })
                .sort({ created_at: -1 });

            if (!latestTimetable || !latestTimetable.tasks) {
                return {
                    totalTasks: 0,
                    totalActualCost: 0,
                    totalBaselineCost: 0,
                    totalCost: 0,
                    totalRemainingCost: 0,
                    costVariance: 0,
                    costVariancePercent: 0,
                    avgPercentComplete: 0,
                    completedTasks: 0,
                    inProgressTasks: 0,
                    notStartedTasks: 0
                };
            }

            const pipeline = [
                { $match: { _id: latestTimetable._id } },
                { $unwind: '$tasks' },
                {
                    $group: {
                        _id: null,
                        totalTasks: { $sum: 1 },
                        totalActualCost: { $sum: { $ifNull: ['$tasks.actual_cost', 0] } },
                        totalBaselineCost: { $sum: { $ifNull: ['$tasks.baseline_cost', 0] } },
                        totalCost: { $sum: { $ifNull: ['$tasks.cost', 0] } },
                        totalRemainingCost: { $sum: { $ifNull: ['$tasks.remaining_cost', 0] } },
                        avgPercentComplete: { $avg: '$tasks.percent_complete' },
                        completedTasks: {
                            $sum: { $cond: [{ $eq: ['$tasks.percent_complete', 100] }, 1, 0] }
                        },
                        inProgressTasks: {
                            $sum: {
                                $cond: [
                                    {
                                        $and: [
                                            { $gt: ['$tasks.percent_complete', 0] },
                                            { $lt: ['$tasks.percent_complete', 100] }
                                        ]
                                    }, 1, 0
                                ]
                            }
                        },
                        notStartedTasks: {
                            $sum: { $cond: [{ $eq: ['$tasks.percent_complete', 0] }, 1, 0] }
                        },
                        criticalTasks: {
                            $sum: { $cond: ['$tasks.critical', 1, 0] }
                        }
                    }
                },
                {
                    $addFields: {
                        costVariance: { $subtract: ['$totalActualCost', '$totalBaselineCost'] },
                        costVariancePercent: {
                            $cond: {
                                if: { $eq: ['$totalBaselineCost', 0] },
                                then: 0,
                                else: {
                                    $multiply: [
                                        {
                                            $divide: [
                                                { $subtract: ['$totalActualCost', '$totalBaselineCost'] },
                                                '$totalBaselineCost'
                                            ]
                                        },
                                        100
                                    ]
                                }
                            }
                        },
                        costEfficiency: {
                            $cond: {
                                if: { $eq: ['$totalActualCost', 0] },
                                then: 0,
                                else: {
                                    $multiply: [
                                        { $divide: ['$totalBaselineCost', '$totalActualCost'] },
                                        100
                                    ]
                                }
                            }
                        },
                        budgetUtilization: {
                            $cond: {
                                if: { $eq: ['$totalCost', 0] },
                                then: 0,
                                else: {
                                    $multiply: [
                                        { $divide: ['$totalActualCost', '$totalCost'] },
                                        100
                                    ]
                                }
                            }
                        }
                    }
                },
                {
                    $project: {
                        _id: 0,
                        totalTasks: 1,
                        totalActualCost: { $round: ['$totalActualCost', 2] },
                        totalBaselineCost: { $round: ['$totalBaselineCost', 2] },
                        totalCost: { $round: ['$totalCost', 2] },
                        totalRemainingCost: { $round: ['$totalRemainingCost', 2] },
                        costVariance: { $round: ['$costVariance', 2] },
                        costVariancePercent: { $round: ['$costVariancePercent', 2] },
                        costEfficiency: { $round: ['$costEfficiency', 2] },
                        budgetUtilization: { $round: ['$budgetUtilization', 2] },
                        avgPercentComplete: { $round: ['$avgPercentComplete', 1] },
                        completedTasks: 1,
                        inProgressTasks: 1,
                        notStartedTasks: 1,
                        criticalTasks: 1
                    }
                }
            ];

            const result = await Timetable.aggregate(pipeline);
            return result[0] || {
                totalTasks: 0,
                totalActualCost: 0,
                totalBaselineCost: 0,
                totalCost: 0,
                totalRemainingCost: 0,
                costVariance: 0,
                costVariancePercent: 0,
                avgPercentComplete: 0,
                completedTasks: 0,
                inProgressTasks: 0,
                notStartedTasks: 0
            };

        } catch (error) {
            console.error('Cost summary failed:', error);
            return {
                totalTasks: 0,
                totalActualCost: 0,
                totalBaselineCost: 0,
                totalCost: 0,
                totalRemainingCost: 0,
                costVariance: 0,
                costVariancePercent: 0,
                avgPercentComplete: 0,
                completedTasks: 0,
                inProgressTasks: 0,
                notStartedTasks: 0
            };
        }
    }

    /**
     * Get cost trends and projections
     */
    async getCostTrends(projectId) {
        try {
            const monthlyCosts = await this.getCostsByYearMonth(projectId);
            const summary = await this.getCostSummary(projectId);

            if (monthlyCosts.length === 0) {
                return {
                    trends: [],
                    projectedCompletion: null,
                    burnRate: 0,
                    estimatedTotalCost: summary.totalCost
                };
            }

            // Calculate burn rate (average monthly actual cost)
            const totalActualCost = monthlyCosts.reduce((sum, month) => sum + month.totalActualCost, 0);
            const burnRate = monthlyCosts.length > 0 ? totalActualCost / monthlyCosts.length : 0;

            // Estimate total project cost based on current trends
            const avgCompletionRate = summary.avgPercentComplete / 100;
            const estimatedTotalCost = avgCompletionRate > 0
                ? (summary.totalActualCost / avgCompletionRate)
                : summary.totalCost;

            return {
                trends: monthlyCosts,
                burnRate: Math.round(burnRate * 100) / 100,
                estimatedTotalCost: Math.round(estimatedTotalCost * 100) / 100,
                costEfficiencyTrend: this.calculateEfficiencyTrend(monthlyCosts),
                summary
            };

        } catch (error) {
            console.error('Cost trends calculation failed:', error);
            return {
                trends: [],
                burnRate: 0,
                estimatedTotalCost: 0,
                summary: {}
            };
        }
    }

    /**
     * Calculate cost efficiency trend
     */
    calculateEfficiencyTrend(monthlyCosts) {
        if (monthlyCosts.length < 2) return 'stable';

        const recent = monthlyCosts.slice(-3);
        const avgRecentEfficiency = recent.reduce((sum, month) => sum + month.costEfficiency, 0) / recent.length;
        const firstEfficiency = monthlyCosts[0].costEfficiency;

        if (avgRecentEfficiency > firstEfficiency + 5) return 'improving';
        if (avgRecentEfficiency < firstEfficiency - 5) return 'declining';
        return 'stable';
    }

    /**
     * Main method for your getReports function
     */
    async generateCostReport(projectId, options = {}) {
        try {
            const [summary, trends] = await Promise.all([
                this.getCostSummary(projectId),
                this.getCostTrends(projectId),
            ]);

            return {
                summary,
                monthlyCosts: trends.trends,
                burnRate: trends.burnRate,
                estimatedTotalCost: trends.estimatedTotalCost,
                costEfficiencyTrend: trends.costEfficiencyTrend,
                lastUpdated: new Date().toISOString()
            };

        } catch (error) {
            console.error('Generate cost report failed:', error);
            return {
                summary: {},
                trends: [],
                monthlyCosts: [],
                burnRate: 0,
                estimatedTotalCost: 0,
                error: error.message
            };
        }
    }
}

export default new CostAnalysisService();