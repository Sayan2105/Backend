export const getPagination = (page, limit) => {
    const LIMIT = +limit ? +limit : undefined;
    const Page = +page || 1;
    return { skip: (Page - 1) * LIMIT || 0, take: LIMIT };
};