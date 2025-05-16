export const roleBasedCondition = (req, patientSpecific = false) => {
    const { id, role } = req.user

    if (patientSpecific) return role === 'patient' ? { patientId: id } : {}

    // condition for patient and doctor
    return role === 'patient' ? { patientId: id } : role === 'doctor' ? { doctorId: id } : {}  // admins can see all
}


