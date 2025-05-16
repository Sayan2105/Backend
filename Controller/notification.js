import prisma from '../database/config.js'



// export const getNotifications = async(req, res) => {
//     try {
//         const { page, limit, search } = req.query

//         const {user} = req

//         const condition = user.role === 'admin' ? {} :



//         // pagination
//         const { take, skip } = getPagination(page, limit)

//         const [data, total_count] = await prisma.$transaction([
//             prisma.notification.findMany({
//                 where: condition,
//                 select: {

//                     type: true,
//                     title: true,
//                     message: true,
//                     createdAt: true,
//                     isPatientRead: true,
//                     isStaffRead: true,
//                     isAdminRead: true
//                 },
//                 skip,
//                 take,
//                 orderBy: {
//                     createdAt: 'desc'
//                 }
//             }),
//             prisma.notification.count({ where: condition }) // getting count conditionally too
//         ])

//         const total_pages = Math.ceil(total_count / take) || 0

//         return res.json({ data, total_pages })

//     } catch (error) {
//         return res.status(400).send({
//             message: error.message
//         })
//     } finally {
//         prisma.$disconnect()
//     }
// }