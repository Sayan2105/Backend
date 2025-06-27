import { currencyFormat } from "../../utils/currency.js"
import { PdfHeader, From, To, Totals, PdfFooter } from "./pdfComponents.js"


export const AmbulanceInvoice = (params) => {
  return `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ambulance Invoice</title>
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body>
    <div class="max-w-5xl mx-auto p-4 space-y-8 bg-white rounded-lg">
      <!-- Header -->
      ${PdfHeader({ id: params.id, title: "Ambulance Invoice", date: params.date })}

      <!-- From & To -->
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2">
        ${From()}
        ${To({ id: params.patientId, name: params.name, address: params.address, phone: params.phone, email: params.email })}
      </div>

      <!-- Service Details -->
      <div class="overflow-hidden border border-gray-200 rounded-lg">
        <div class="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 class="flex text-lg font-semibold text-gray-900 items-center gap-2">
            <svg class="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v8a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 1a1 1 0 00-1 1v4a1 1 0 002 0v-1.586l1.293 1.293a1 1 0 001.414-1.414L12.414 10l2.293-2.293a1 1 0 00-1.414-1.414L12 7.586V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
            </svg>
            Ambulance Service Details
          </h3>
        </div>
        <table class="min-w-full text-sm">
          <thead class="bg-gray-50">
            <tr>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Vehicle No</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Model</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Charge</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Standard Charge</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Kilometers</th>
              <th class="py-4 px-6 text-left font-semibold text-gray-700 uppercase">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr class="hover:bg-gray-50">
              <td class="flex py-6 px-6 text-gray-900 items-center gap-2">
                <span class="inline-block w-2 h-2 bg-red-500 rounded-full"></span>
               ${params.vehicleNumber}
              </td>
              <td class="py-6 px-6 text-gray-700">${params.model}</td>
              <td class="py-6 px-6">
                <span class="px-2 py-1 text-blue-800 text-xs font-medium bg-blue-100 rounded-full">
                  ${params.charge}
                </span>
              </td>
              <td class="py-6 px-6 font-mono text-gray-900">${currencyFormat(params.standard_charge)}</td>
              <td class="py-6 px-6 font-mono text-gray-900">
                <span class="px-2 py-1 text-green-800 text-sm font-medium bg-green-100 rounded">
                  ${params.kilometers} km
                </span>
              </td>
              <td class="py-6 px-6 font-mono font-semibold text-lg text-gray-900">${currencyFormat(params.total)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Totals -->
      ${Totals({ subtotal: params.subtotal, discount: params.discount, discount_amount: params.discount_amount, tax: params.tax, tax_amount: params.tax_amount, total: params.grandTotal })}

      <!-- Footer -->
      ${PdfFooter({ paymentInfo: params.paymentInfo, notes: `Thank you for choosing our ambulance service! \n We wishing for your speedy recovery` })}

      <!-- Emergency Note -->
      <div class="p-4 mt-4 text-center bg-red-50 border border-red-200 rounded-lg">
        <p class="text-red-800 text-sm font-medium">🚨 For Emergency Services: Call 108 | 24/7 Available</p>
      </div>
    </div>
  </body>
</html>
    `
}