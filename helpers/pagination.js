export const getPagination = (page, limit) => {
    const LIMIT = +limit || 10;
    const Page = +page || 1;
    return { skip: (Page - 1) * LIMIT, take: LIMIT };
};