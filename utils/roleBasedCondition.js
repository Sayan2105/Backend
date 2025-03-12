export const roleBasedCondition = (req) => {
    const { id, role } = req.user
    // condition 
    return (
        ['admin' , 'reciptionist'].includes(role) ? {}
            : role === "patient"
                ? { patientId: id }
                : { doctorId: id }
    )
}