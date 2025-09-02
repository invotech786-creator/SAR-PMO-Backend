export const formatEvidence = (evidence) => {
    return {
        evidenceDetails: {
            status: evidence.status,
            statusUpdatedBy: evidence.statusUpdatedBy || null,
            statusUpdatedAt: evidence.statusUpdatedAt || null,
        },
        reviewApplierDetails: evidence.reviews?.map(formatReviewApplierDetails) || [],
        reviewResponderDetails: evidence.reviews?.map(formatReviewResponderDetails) || [],
    };
}



export const formatDate = (date) => {
    return date ? new Date(date).toISOString().replace('T', ' ').substring(0, 19) : null;
}

export const mapStatus = (status) => {
    const map = {
        0: 'pending',
        1: 'open',
        2: 'approved',
        3: 'approved_with_comments',
        4: 'revise_and_resubmit',
        5: 'rejected',
        6: 'for_information'
    };
    return map[status] || 'unknown';
}

export const getStatusFormatted = (status) => {
    const map = {
        0: { label: 'Pending', color: 'warning' },
        1: { label: 'Open', color: 'info' },
        2: { label: 'Approved', color: 'primary' },
        3: { label: 'Approved with comments', color: 'primary' },
        4: { label: 'Revise and resubmit', color: 'danger' },
        5: { label: 'Rejected', color: 'danger' },
        6: { label: 'For information', color: 'secondary' }
    };
    return map[status] || { label: 'Unknown', color: 'default' };
}

export const formatReviewApplierDetails = (review) => {
    return {
        reviewDetails: {
            id: review._id,
            responseEn: review.responseEn,
            responseAr: review.responseAr,
            createdBy: review.createdBy || null,
            createdAt: review.createdAt,
            updatedAt: review.updatedAt,
        },
        checks: review.checks || [],
        statusLogs: review.status_logs || [],
        attachments: review.attachments || [],
    };
}

export const formatReviewResponderDetails = (review) => {
    return {
        notes: review.notes || [],
    };
}

