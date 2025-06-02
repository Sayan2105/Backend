import prisma from '../../../database/config.js'
import { getPagination } from '../../../helpers/pagination.js'
import { removeImage } from '../../../utils/remove-image.js'


export const createNews = async (req, res) => {
    try {
        const data = req.body;
        await prisma.news.create({
            data: {
                ...data,
                pdf: req.file.filename,
            },
        })

        return res.json({ message: 'News created successfully' })
    } catch (error) {
        return res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}


export const updateNews = async (req, res) => {
    try {
        const id = +req.params.id;
        const data = req.body;
        const news = await prisma.news.findUnique({ where: { id }, select: { pdf: true } })
        if (!news) {
            return res.status(400).json({ message: 'News not found' })
        }
        await prisma.news.update({
            where: { id },
            data: {
                ...data,
                pdf: req.file ? req.file.filename : news.pdf,
            }
        })
        if (req.file) removeImage(news.pdf) // here remove image simply deletes all kind of files
        return res.json({ message: 'News updated successfully' })
    } catch (error) {
        return res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}



export const getAllNews = async (req, res) => {
    try {
        const { page, limit, search } = req.query;
        const condition = {};


        if (search === 'unexpired') {
            condition.date = { gte: new Date().toISOString().split('T')[0] }
        } else {
            condition.date = search
        }

        const { take, skip } = getPagination(page, limit);

        const [data, total_count] = await prisma.$transaction([
            prisma.news.findMany({
                where: condition,
                take,
                skip,
                orderBy: {
                    id: 'desc'
                }
            }),
            prisma.news.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / take) || 0;

        return res.json({ data, total_pages })

    } catch (error) {
        return res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}


export const deleteNews = async (req, res) => {
    try {
        const id = +req.params.id;
        const data = await prisma.news.delete({ where: { id }, select: { pdf: true } })
        if (data.pdf) removeImage(data.pdf) // here remove image simply deletes all kind of files
        return res.json({ message: 'News deleted successfully' })
    } catch (error) {
        return res.status(400).json({ message: error.message });
    } finally {
        await prisma.$disconnect();
    }
}