import { currencyFormat } from "../../utils/currency.js"
import { PdfHeader, From, To, Totals, PdfFooter } from "./pdfComponents.js"


export const AppointmentInvoice = (params) => {
  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Appointment Invoice</title>
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body>
    <div class="max-w-5xl mx-auto p-4 space-y-8 bg-white rounded-lg">
      <!-- Header -->
      ${PdfHeader({ id: params.id, title: "Appointment Invoice", date: params.date })}

      <!-- From & To -->
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2">
        ${From()}
        ${To({ id: params.patientId, name: params.name, address: params.address, phone: params.phone, email: params.email })}
      </div>

      <!-- Service Details -->
      <div class="overflow-hidden border border-gray-200 rounded-lg">
        <div class="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 class="flex text-lg font-semibold text-gray-900 items-center gap-2">
          <svg class="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 2a1 1 0 00-1 1v1H5a2 2 0 00-2 2v1h14V6a2 2 0 00-2-2h-.002V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zM17 9H3v7a2 2 0 002 2h10a2 2 0 002-2V9z"/>
          </svg>
            Appointment Details
          </h3>
        </div>
        <table class="min-w-full text-sm">
          <thead class="bg-gray-50">
            <tr>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Consultant Name</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Shift</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Priority</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Status</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Fees</th>
            </tr>
          </thead>
          <tbody>
            <tr class="hover:bg-gray-50">
              <td class="flex py-6 px-6 text-gray-900 items-center gap-2">
                <span class="inline-block w-2 h-2 bg-red-500 rounded-full"></span>
               ${params.doctor}
              </td>
              <td class="py-6 px-6 text-gray-700">${params.shift}</td>
              <td class="py-6 px-6">
                <span class="px-2 py-1 text-blue-800 text-xs font-medium bg-blue-100 rounded-full">
                  ${params.priority}
                </span>
              </td>
              <td class="py-6 px-6 font-mono text-gray-900">
                <span class="px-2 py-1 text-green-800 text-sm font-medium bg-green-100 rounded">
                  ${params.status}
                </span>
              </td>
              <td class="py-6 px-6 font-mono font-semibold text-lg text-gray-900">${currencyFormat(params.fees)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Totals -->
      ${Totals({ subtotal: params.subtotal, discount: params.discount, tax: params.tax, total: params.grandTotal })}

      <!-- Footer -->
      ${PdfFooter({ paymentInfo: params.paymentInfo, notes: `Thank you for choosing our healthcare!` })}

      <!-- Emergency Note -->
      <div class="p-4 mt-4 text-center bg-red-50 border border-red-200 rounded-lg">
        <p class="text-red-800 text-sm font-medium">🚨 For Emergency Services: Call 108 | 24/7 Available</p>
      </div>
    </div>
  </body>
</html>
    `
}