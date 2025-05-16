import prisma from '../database/config.js'
import { getPagination } from '../helpers/pagination.js'


export const createPrescription = async (req, res) => {
    try {

        const { opdId, ipdId } = req.query
        const { header_note, medicine, finding } = req.body;

        console.log({ opdId, ipdId });


        await prisma.prescription.create({
            data: {
                opdId: opdId || null,
                ipdId: ipdId || null,
                header_note,
                prescMedicines: {  // Matches the updated relation name
                    create: medicine
                },
                prescFindings: {  // Matches the updated relation name
                    create: finding
                }
            }
        });

        res.status(201).json({ message: "Prescription created successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}




export const updatePrescription = async (req, res) => {
    try {
        const id = +req.params.id; //here id is integer
        const { header_note, medicine, finding } = req.body;

        await prisma.$transaction([

            prisma.prescMedicine.deleteMany({
                where: { prescriptionId: id } // where prescription id matched
            }),
            prisma.prescFinding.deleteMany({
                where: { prescriptionId: id } // where prescription id matched
            }),

            // Update prescription with new relations
            prisma.prescription.update({
                where: { id },
                data: {
                    header_note,
                    prescMedicines: {
                        create: medicine
                    },
                    prescFindings: {
                        create: finding
                    }
                }
            })
        ]);

        res.json({
            message: "Prescription updated successfully"
        })
    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}



export const deletePrescription = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.prescription.delete({
            where: { id },
        })
        res.json({ message: "Prescription deleted successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}



export const getPrescriptionDetails = async (req, res) => {
    try {
        const id = +req.params.id

        const data = await prisma.prescription.findUnique({
            where: { id },
            include: {
                prescMedicines: {
                    select: {
                        medicineId: true,
                        categoryId: true,
                        doseDurationId: true,
                        doseIntervalId: true,
                        category: {
                            select: {
                                name: true
                            }
                        },
                        medicine: {
                            select: {
                                id: true,
                                name: true
                            }
                        },
                        doseInterval: {
                            select: {
                                id: true,
                                interval: true
                            }
                        },
                        doseDuration: {
                            select: {
                                id: true,
                                duration: true
                            }
                        },
                        instruction: true
                    }
                },
                prescFindings: {
                    select: {
                        findingCategoryId: true,
                        findingNameId: true,
                        findingCategory: {
                            select: {
                                id: true,
                                name: true
                            }
                        },
                        findingName: {
                            select: {
                                id: true,
                                name: true
                            }
                        },
                        description: true
                    },
                },
                opd: {
                    select: {
                        appointment: {
                            select: {
                                patient: {
                                    select: {
                                        name: true
                                    }
                                },
                                doctor: {
                                    select: {
                                        name: true
                                    }
                                }
                            }
                        }
                    }
                },

                ipd: {
                    select: {
                        date: true,
                        patient: {
                            select: {
                                name: true
                            }
                        },
                        doctor: {
                            select: {
                                name: true
                            }
                        }
                    }
                }
            },



        })
        res.json(data)
    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}




export const getPrescriptions = async (req, res) => {
    try {

        const { opdId, ipdId } = req.query

        const condition = { opdId, ipdId }

        const data = await prisma.prescription.findMany({
            where: condition,
            select: {
                id: true,
                ipdId: true,
                opdId: true,
                prescFindings: {
                    select: {
                        findingName: { select: { name: true } },
                        description: true
                    }
                }
            },
            orderBy: {
                id: 'desc'
            }
        })

        return res.json(data)

    } catch (error) {
        res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}