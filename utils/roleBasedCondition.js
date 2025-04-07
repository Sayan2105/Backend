export const roleBasedCondition = (req) => {
    const { id, role } = req.user
    // condition 
    return role === 'patient' ? { patientId: id } : role === 'doctor' ? { doctorId: id } : {}  // admins can see all

}