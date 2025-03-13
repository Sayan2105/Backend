export const roleBasedCondition = (req) => {
    const { id, role } = req.user
    // condition 
    return (
        ['admin' , 'receptionist','pharmacist'].includes(role) ? {}
            : role === "patient"
                ? { patientId: id }
                : { doctorId: id }
    )
}