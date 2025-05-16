export default function generateNumericPassword(length = 8) {
    let password = '';

    for (let i = 0; i < length; i++) {
        password += Math.floor(Math.random() * 10); // Random digit between 0 and 9
    }

    return password;
}