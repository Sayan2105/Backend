import { config } from "dotenv"
import { currencyFormat } from "../../utils/currency.js"
config()



export const PdfHeader = ({ id, title, date }) => {
    return `
     <div class="flex flex-col sm:flex-row sm:justify-between gap-5 mb-4 sm:items-center border-b-2 border-dashed dark:border-gray-500 p-5">
            <div >
                <div class="flex items-center gap-2">
                    <img src="${process.env.LOGO_URL}" alt="Logo" class="w-16 h-16 object-cover" />
                    <div>
                        <h1 class="text-xl font-bold text-gray-800 dark:text-white">Vertica HealthCare</h1>
                        <p class="text-xs text-gray-600 dark:text-gray-300">www.example.com</p>
                    </div>
                </div>
            </div>
            <div>
                <h1 class="text-xl font-bold text-gray-800 dark:text-white">${title}</h1>
                <p class="text-xs text-gray-600 dark:text-gray-300 font-mono">#${id}</p>
                <p class="text-xs text-gray-600 dark:text-gray-300">Date: ${date}</p>
            </div>
        </div>
    `
}



export const From = () => (
    `
    <div class="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
            <h3 class="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase mb-4">Service Provider</h3>
            <p class="whitespace-pre-line text-gray-600 dark:text-gray-300">Vertica HealthCare</p>
            <p class="whitespace-pre-line text-xs text-gray-600 dark:text-gray-300">New Market purwa</p>
            <p class="whitespace-pre-line text-xs text-gray-600 dark:text-gray-300">Tulsipur, UP, 271208</p>
            <p class="whitespace-pre-line text-xs text-gray-600 dark:text-gray-300">info@example.com</p>
            <p class="whitespace-pre-line text-xs text-gray-600 dark:text-gray-300">+91 9876543210</p>
        </div>
    `
)


export const To = ({ id, name, address, phone, email }) => (
    `
    <div class="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
            <h3 class="text-sm font-semibold text-blue-600 dark:text-blue-300 uppercase mb-4">Bill To</h3>
            <p class="whitespace-pre-line text-gray-600 dark:text-gray-300">${name} (${id})</p>
            <p class="whitespace-pre-line text-xs text-gray-600 dark:text-gray-300">${address}</p>
            <p class="text-gray-600 text-xs dark:text-gray-300">${email}</p>
            <p class="text-gray-600 text-xs dark:text-gray-300">${phone}</p>
    </div>
    `
)



export const Totals = ({ subtotal, discount, discount_amount, tax, tax_amount, total }) => (
    `
     <div class="ml-auto w-[300px]">
            <div class="space-y-2">
                <div class="flex justify-between">
                    <span class="text-gray-600 dark:text-gray-300">Subtotal:</span>
                    <span class="text-gray-900 dark:text-gray-400 font-mono">${currencyFormat(subtotal)}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-600 dark:text-gray-300">Tax (${tax?.toFixed(2)}%):</span>
                    <span class="text-gray-900 dark:text-gray-400 font-mono">${currencyFormat(tax_amount || (tax / 100) * subtotal)}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-gray-600 dark:text-gray-300">Discount (${discount?.toFixed(2)}%):</span>
                    <span class="text-gray-900 dark:text-gray-400 font-mono">${currencyFormat(discount_amount || (discount / 100) * subtotal)}</span>
                </div>
                <div class="flex justify-between border-t pt-2">
                    <span class="font-semibold text-gray-800 text-xl">Grand Total:</span>
                    <span class="font-semibold text-gray-800 font-mono text-xl">${currencyFormat(total)}</span>
                </div>
            </div>
    </div>
    `
)



export const PdfFooter = ({ paymentInfo, notes }) => (
    `
    <div class="grid grid-cols-2 gap-8">
            <div>
                <h3 class="text-sm font-semibold text-gray-800 dark:text-white mb-2">Payment Information</h3>
                <p class="whitespace-pre-line text-gray-600 dark:text-gray-400 text-sm">${paymentInfo}</p>
            </div>
            <div>
                <h3 class="text-sm font-semibold dark:text-white text-gray-800 mb-2">Notes</h3>
                <p class="whitespace-pre-line text-gray-600 dark:text-gray-400 text-sm">${`Thanks for your business.\n ${ notes }`}</p>
            </div>
        </div>
    `
)