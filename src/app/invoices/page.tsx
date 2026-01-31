'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  date: string;
  dueDate: string;
  items: InvoiceItem[];
  notes: string;
  status: 'draft' | 'sent' | 'paid';
}

interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
}

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);
  const [formData, setFormData] = useState<Omit<Invoice, 'id'>>({
    invoiceNumber: '',
    clientName: '',
    clientEmail: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    items: [{ description: '', quantity: 1, rate: 0 }],
    notes: '',
    status: 'draft'
  });

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-invoices');
    if (saved) setInvoices(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-invoices', JSON.stringify(invoices));
  }, [invoices]);

  const generateInvoiceNumber = () => {
    const year = new Date().getFullYear();
    const count = invoices.filter(i => i.invoiceNumber.startsWith(`INV-${year}`)).length + 1;
    return `INV-${year}-${String(count).padStart(3, '0')}`;
  };

  const createInvoice = () => {
    if (!formData.clientName || formData.items.every(i => !i.description)) return;
    const newInvoice: Invoice = {
      id: Date.now().toString(),
      ...formData,
      invoiceNumber: formData.invoiceNumber || generateInvoiceNumber(),
      items: formData.items.filter(i => i.description)
    };
    setInvoices([newInvoice, ...invoices]);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      invoiceNumber: generateInvoiceNumber(),
      clientName: '',
      clientEmail: '',
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      items: [{ description: '', quantity: 1, rate: 0 }],
      notes: '',
      status: 'draft'
    });
    setShowForm(false);
  };

  const updateStatus = (id: string, status: Invoice['status']) => {
    setInvoices(invoices.map(i => i.id === id ? { ...i, status } : i));
    if (viewingInvoice?.id === id) {
      setViewingInvoice({ ...viewingInvoice, status });
    }
  };

  const deleteInvoice = (id: string) => {
    if (confirm('Delete this invoice?')) {
      setInvoices(invoices.filter(i => i.id !== id));
      if (viewingInvoice?.id === id) setViewingInvoice(null);
    }
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { description: '', quantity: 1, rate: 0 }]
    });
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData({ ...formData, items: newItems });
  };

  const removeItem = (index: number) => {
    if (formData.items.length > 1) {
      setFormData({ ...formData, items: formData.items.filter((_, i) => i !== index) });
    }
  };

  const calculateTotal = (items: InvoiceItem[]) => {
    return items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  };

  const printInvoice = () => {
    window.print();
  };

  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + calculateTotal(i.items), 0);
  const totalPending = invoices.filter(i => i.status === 'sent').reduce((s, i) => s + calculateTotal(i.items), 0);

  return (
    <main className="min-h-screen bg-gray-900 text-white print:bg-white print:text-black">
      <div className="print:hidden">
        <Navigation />
      </div>
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {!viewingInvoice ? (
          <>
            <div className="flex justify-between items-start mb-8 print:hidden">
              <div>
                <h1 className="text-3xl font-bold mb-2">🧾 Invoices</h1>
                <p className="text-gray-400">Create and manage client invoices</p>
              </div>
              <button
                onClick={() => { setFormData({...formData, invoiceNumber: generateInvoiceNumber()}); setShowForm(true); }}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
              >
                + Create Invoice
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6 print:hidden">
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold">{invoices.length}</p>
                <p className="text-sm text-gray-400">Total Invoices</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-green-400">${totalPaid}</p>
                <p className="text-sm text-gray-400">Paid</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-yellow-400">${totalPending}</p>
                <p className="text-sm text-gray-400">Pending</p>
              </div>
            </div>

            {/* Invoice List */}
            {invoices.length > 0 ? (
              <div className="space-y-3">
                {invoices.map(invoice => (
                  <div key={invoice.id} className="bg-gray-800 rounded-lg p-4 flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm text-blue-400">{invoice.invoiceNumber}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          invoice.status === 'paid' ? 'bg-green-600' :
                          invoice.status === 'sent' ? 'bg-yellow-600' : 'bg-gray-600'
                        }`}>
                          {invoice.status}
                        </span>
                      </div>
                      <p className="font-medium">{invoice.clientName}</p>
                      <p className="text-sm text-gray-400">{invoice.date} • Due: {invoice.dueDate}</p>
                    </div>
                    <div className="text-right mr-4">
                      <p className="text-xl font-bold">${calculateTotal(invoice.items)}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setViewingInvoice(invoice)}
                        className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded text-sm"
                      >
                        View
                      </button>
                      <select
                        value={invoice.status}
                        onChange={(e) => updateStatus(invoice.id, e.target.value as Invoice['status'])}
                        className="bg-gray-700 rounded px-2 py-1 text-sm"
                      >
                        <option value="draft">Draft</option>
                        <option value="sent">Sent</option>
                        <option value="paid">Paid</option>
                      </select>
                      <button
                        onClick={() => deleteInvoice(invoice.id)}
                        className="px-2 py-1 text-red-400 hover:text-red-300"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-800 rounded-xl p-8 text-center print:hidden">
                <p className="text-gray-400">No invoices yet</p>
              </div>
            )}
          </>
        ) : (
          /* Invoice View */
          <div>
            <div className="flex justify-between mb-6 print:hidden">
              <button
                onClick={() => setViewingInvoice(null)}
                className="text-blue-400 hover:text-blue-300"
              >
                ← Back to Invoices
              </button>
              <div className="flex gap-2">
                <button
                  onClick={printInvoice}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                >
                  🖨️ Print
                </button>
                <select
                  value={viewingInvoice.status}
                  onChange={(e) => updateStatus(viewingInvoice.id, e.target.value as Invoice['status'])}
                  className="bg-gray-700 rounded-lg px-4 py-2"
                >
                  <option value="draft">Draft</option>
                  <option value="sent">Sent</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
            </div>

            {/* Printable Invoice */}
            <div className="bg-white text-black rounded-xl p-8 print:p-0 print:rounded-none">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h1 className="text-2xl font-bold">INVOICE</h1>
                  <p className="text-gray-600">{viewingInvoice.invoiceNumber}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">Your Photography Business</p>
                  <p className="text-sm text-gray-600">your@email.com</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold text-gray-500 text-sm mb-1">BILL TO</h3>
                  <p className="font-medium">{viewingInvoice.clientName}</p>
                  {viewingInvoice.clientEmail && <p className="text-sm">{viewingInvoice.clientEmail}</p>}
                </div>
                <div className="text-right">
                  <p><span className="text-gray-500">Date:</span> {viewingInvoice.date}</p>
                  <p><span className="text-gray-500">Due:</span> {viewingInvoice.dueDate}</p>
                </div>
              </div>

              <table className="w-full mb-8">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-2">Description</th>
                    <th className="text-right py-2">Qty</th>
                    <th className="text-right py-2">Rate</th>
                    <th className="text-right py-2">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {viewingInvoice.items.map((item, i) => (
                    <tr key={i} className="border-b border-gray-100">
                      <td className="py-3">{item.description}</td>
                      <td className="text-right py-3">{item.quantity}</td>
                      <td className="text-right py-3">${item.rate}</td>
                      <td className="text-right py-3">${item.quantity * item.rate}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={3} className="text-right py-4 font-bold">Total:</td>
                    <td className="text-right py-4 font-bold text-xl">${calculateTotal(viewingInvoice.items)}</td>
                  </tr>
                </tfoot>
              </table>

              {viewingInvoice.notes && (
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-semibold text-gray-500 text-sm mb-1">NOTES</h3>
                  <p className="text-sm">{viewingInvoice.notes}</p>
                </div>
              )}

              <p className="text-center text-gray-400 text-sm mt-8">Thank you for your business!</p>
            </div>
          </div>
        )}

        {/* Create Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-gray-800 rounded-xl p-6 max-w-lg w-full my-8">
              <h2 className="text-xl font-semibold mb-4">Create Invoice</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400">Invoice #</label>
                    <input
                      type="text"
                      value={formData.invoiceNumber}
                      onChange={(e) => setFormData({...formData, invoiceNumber: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Client Name</label>
                    <input
                      type="text"
                      value={formData.clientName}
                      onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                </div>
                <input
                  type="email"
                  placeholder="Client Email"
                  value={formData.clientEmail}
                  onChange={(e) => setFormData({...formData, clientEmail: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400">Date</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Due Date</label>
                    <input
                      type="date"
                      value={formData.dueDate}
                      onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Line Items</label>
                  {formData.items.map((item, i) => (
                    <div key={i} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Description"
                        value={item.description}
                        onChange={(e) => updateItem(i, 'description', e.target.value)}
                        className="flex-1 bg-gray-700 rounded-lg px-3 py-2 text-sm"
                      />
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItem(i, 'quantity', parseInt(e.target.value))}
                        className="w-16 bg-gray-700 rounded-lg px-2 py-2 text-sm"
                      />
                      <input
                        type="number"
                        min="0"
                        placeholder="$"
                        value={item.rate}
                        onChange={(e) => updateItem(i, 'rate', parseFloat(e.target.value))}
                        className="w-20 bg-gray-700 rounded-lg px-2 py-2 text-sm"
                      />
                      {formData.items.length > 1 && (
                        <button onClick={() => removeItem(i)} className="text-red-400">✕</button>
                      )}
                    </div>
                  ))}
                  <button onClick={addItem} className="text-sm text-blue-400 hover:text-blue-300">
                    + Add Item
                  </button>
                </div>

                <textarea
                  placeholder="Notes (optional)"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  rows={2}
                />

                <div className="text-right text-xl font-bold">
                  Total: ${calculateTotal(formData.items)}
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={createInvoice} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg">
                  Create Invoice
                </button>
                <button onClick={resetForm} className="px-4 py-2 bg-gray-700 rounded-lg">Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
