export const uID = (prefix, length = 5) => {

    let ID = ''
    for (let i = 0; i < length; i++) {
        ID += Math.round(Math.random() * 9)
    }

    return `${prefix + new Date().getFullYear() + ID}`

}