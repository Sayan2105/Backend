const getSlotsByDate = (data, date) => {
    return data
        .filter(item => item.time.split('T')[0] === date)
        .map(item => ({
            ...item,
            time: item.time.split('T')[1].slice(0, 5) // keep only "HH:mm" part
        }));
};



export { getSlotsByDate };