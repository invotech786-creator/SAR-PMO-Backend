import User from '../models/User.js';


export default class MeetingValidateService {
    static async validateMeetingData(req, meetingData, { isUpdate = false } = {}) {

        // === Validate meeting date and time ===
        this.validateMeetingDateTime(req, meetingData, { isUpdate });

        // === Validate participants ===
        const cleanedParticipants = await this.validateParticipantsData(req, meetingData.participants || [])

        // === Validate previousProcesses ===
        const cleanedPreviousProcesses = await this.validatePreviousProcessesData(req, meetingData.previousProcesses || [])

        // === Validate processes ===
        const cleanedProcesses = await this.validateProcessData(req, meetingData.processes || [])

        return {
            cleanedParticipants,
            cleanedPreviousProcesses,
            cleanedProcesses
        };
    }

    static validateMeetingDateTime(req, meetingData, { isUpdate = false } = {}) {

        const dateStr = meetingData.date.toISOString().split('T')[0];
        const startDateTime = new Date(`${dateStr}T${meetingData.startTime}`);
        const endDateTime = new Date(`${dateStr}T${meetingData.endTime}`);

        if (startDateTime >= endDateTime) {
            throw new Error(req.__('messages.start_time_must_be_less_than_end_time'));
        }

        if (startDateTime < new Date() || endDateTime < new Date()) {
            if (isUpdate) {
                throw new Error(req.__('messages.cannot_update_past_meeting'));
            }
            throw new Error(req.__('messages.start_time_and_end_time_cannot_be_in_the_past'));
        }
    }

static async validateParticipantsData(req, participants) {
    let cleanedParticipants = [];
    if (participants.length > 0) {
        const userIds = participants.map(p => p.user);

        const users = await User.find({ _id: { $in: userIds } }).select('_id nameEn nameAr isActive');
        const validUserIds = users.map(u => u._id.toString());

        // Check for inactive users
        const inactiveUsers = users.filter(u => u.isActive === false);
        if (inactiveUsers.length > 0) {
            const inactiveUserNames = inactiveUsers.map(u => u.nameEn || u.nameAr || u._id).join(', ');
            throw new Error(`${req.__('messages.cannot_add_inactive_users_as_participants')}: ${inactiveUserNames}`);
        }

        cleanedParticipants = participants.map(p => {
            if (!validUserIds.includes(p.user.toString())) {
                throw new Error(`${req.__('messages.user_not_found')}: ${p.user}`);
            }
            return {
                user: p.user,
                status: p.status || 'not_confirmed'
            };
        });
    }
    return cleanedParticipants;
}

    static async validatePreviousProcessesData(req, previousProcesses) {
        let cleanedPreviousProcesses = [];
        if (previousProcesses.length > 0) {
            cleanedPreviousProcesses = previousProcesses.map(p => {
                if (!p.previousProcesses || typeof p.previousProcesses !== 'string') {
                    throw new Error(req.__('messages.invalid_previous_process_description'));
                }
                if (!p.deliver_date) {
                    throw new Error(req.__('messages.deliver_date_required'));
                }
                if (!p.status) {
                    throw new Error(req.__('messages.status_required'));
                }
                if (!p.company) {
                    throw new Error(req.__('messages.company_required'));
                }
                return {
                    previousProcesses: p.previousProcesses,
                    deliver_date: p.deliver_date,
                    status: p.status,
                    company: p.company
                };
            });
        }
        return cleanedPreviousProcesses;
    }

    static async validateProcessData(req, processes) {
        let cleanedProcesses = [];
        if (processes.length > 0) {
            cleanedProcesses = processes.map(p => {
                if (!p.process || typeof p.process !== 'string') {
                    throw new Error(req.__('messages.invalid_process_description'));
                }
                if (!p.deliver_date) {
                    throw new Error(req.__('messages.deliver_date_required'));
                }
                if (!p.status) {
                    throw new Error(req.__('messages.status_required'));
                }
                if (!p.company) {
                    throw new Error(req.__('messages.company_required'));
                }
                return {
                    process: p.process,
                    deliver_date: p.deliver_date,
                    status: p.status,
                    company: p.company
                };
            });
        }
        return cleanedProcesses;
    }
} 