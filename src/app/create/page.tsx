'use client';

import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { PrinterIcon, PhotoIcon, ShareIcon, LinkIcon, SparklesIcon } from '@heroicons/react/24/outline';
import html2canvas from 'html2canvas';

export const dynamic = 'force-dynamic';

interface Item {
  description: string;
  quantity: number;
  price: number;
}

function CreateReceiptContent() {
   const { data: session, status } = useSession();
   const router = useRouter();
   const searchParams = useSearchParams();
   const isTryMode = searchParams.get('mode') === 'try';
   const [documentType, setDocumentType] = useState<'receipt' | 'invoice'>(
     searchParams.get('type') === 'invoice' ? 'invoice' : 'receipt'
   );
   const [customerName, setCustomerName] = useState('');
   const [paymentMethod, setPaymentMethod] = useState('Cash');
   const [dueDate, setDueDate] = useState(() => {
     const date = new Date();
     date.setDate(date.getDate() + 14);
     return date.toISOString().slice(0, 10);
   });
   const [notes, setNotes] = useState('');
   const [terms, setTerms] = useState('');
   const [items, setItems] = useState<Item[]>([{ description: '', quantity: 1, price: 0 }]);
   const [aiPrompt, setAiPrompt] = useState('');
   const [aiLoading, setAiLoading] = useState(false);
   const [aiError, setAiError] = useState('');
   const [aiFilled, setAiFilled] = useState(false);
   const [aiMissing, setAiMissing] = useState<string[]>([]);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState('');
   const [attemptCount, setAttemptCount] = useState(0);
   const [showSignupPrompt, setShowSignupPrompt] = useState(false);
   const [showShareOptions, setShowShareOptions] = useState(false);
   const [generatedReceipt, setGeneratedReceipt] = useState<{
     receiptNumber: string;
     type: 'receipt' | 'invoice';
     customerName: string;
     items: Item[];
     subtotal: number;
     vat: number;
     total: number;
     paymentMethod: string;
     dueDate?: string;
     notes: string;
     terms: string;
     createdAt: string;
   } | null>(null);

  useEffect(() => {
    if (isTryMode) {
      // Anonymous mode - check attempt count
      const attempts = parseInt(localStorage.getItem('receiptAttempts') || '0');
      setAttemptCount(attempts);
      if (attempts >= 2) {
        setShowSignupPrompt(true);
      }
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router, isTryMode]);

  useEffect(() => {
    // Close share dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.share-dropdown')) {
        setShowShareOptions(false);
      }
    };

    if (showShareOptions) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showShareOptions]);

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, price: 0 }]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const updateItem = (index: number, field: keyof Item, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const generateWithAi = async () => {
    if (aiPrompt.trim().length < 3) {
      setAiError('Tell us what the document is for first.');
      return;
    }
    setAiLoading(true);
    setAiError('');
    try {
      const response = await fetch('/api/ai/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });
      const data = await response.json();
      if (!response.ok) {
        setAiError(data.error || 'Could not generate a draft.');
        return;
      }
      const draft = data.draft as {
        type: 'receipt' | 'invoice'; customerName: string; items: Item[];
        paymentMethod: string; dueDate: string; notes: string; terms: string; missingFields: string[];
      };
      setDocumentType(draft.type);
      setCustomerName(draft.customerName);
      setItems(draft.items.length ? draft.items : [{ description: '', quantity: 1, price: 0 }]);
      setPaymentMethod(draft.paymentMethod);
      if (draft.dueDate) setDueDate(draft.dueDate);
      setNotes(draft.notes);
      setTerms(draft.terms);
      setAiMissing(draft.missingFields);
      setAiFilled(true);
      setError('');
    } catch {
      setAiError('Could not reach the AI. Check your connection and try again.');
    } finally {
      setAiLoading(false);
    }
  };

  // A field is flagged only while the AI reported it missing AND it is still empty.
  const needsAttention = (key: string, value: string | number) =>
    aiFilled && (aiMissing.includes(key) || (key.startsWith('items[') && aiMissing.includes('items'))) && !value;
  const attentionClass = (key: string, value: string | number) =>
    needsAttention(key, value) ? ' ring-2 ring-amber-400 bg-amber-50' : '';
  const outstanding = aiFilled
    ? [
        needsAttention('customerName', customerName.trim()) && 'customer name',
        items.some((item, i) => needsAttention(`items[${i}].description`, item.description.trim())) && 'item descriptions',
        items.some((item, i) => needsAttention(`items[${i}].price`, item.price)) && 'item prices',
        documentType === 'invoice' && needsAttention('dueDate', dueDate) && 'due date',
      ].filter(Boolean) as string[]
    : [];

  const calculateSubtotal = () => {
    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    return Math.round(subtotal * 100) / 100;
  };

  const calculateVat = () => Math.round(calculateSubtotal() * (session?.user?.vatRate || 0)) / 100;
  const calculateTotal = () => Math.round((calculateSubtotal() + calculateVat()) * 100) / 100;

  const handlePrint = () => {
    const printContent = document.getElementById('receipt-content');
    if (printContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Receipt</title>
              <style>
                body { font-family: monospace; margin: 20px; }
                .receipt { max-width: 300px; margin: 0 auto; }
              </style>
            </head>
            <body>
              <div class="receipt">${printContent.innerHTML}</div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  const handleDownloadImage = async () => {
    const receiptElement = document.getElementById('receipt-content');
    if (receiptElement) {
      try {
        const canvas = await html2canvas(receiptElement, {
          backgroundColor: '#ffffff',
          scale: 2,
        });
        const link = document.createElement('a');
        link.download = `receipt-${generatedReceipt?.receiptNumber || 'preview'}.png`;
        link.href = canvas.toDataURL();
        link.click();
      } catch (error) {
        console.error('Error generating image:', error);
      }
    }
  };

  const handleShare = () => {
    setShowShareOptions(!showShareOptions);
  };

  const shareToWhatsApp = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out this receipt!`);
    window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
    setShowShareOptions(false);
  };

  const shareToFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    setShowShareOptions(false);
  };

  const shareToTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out this receipt!`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    setShowShareOptions(false);
  };

  const shareViaEmail = () => {
    const subject = encodeURIComponent(`Receipt`);
    const body = encodeURIComponent(`Check out this receipt!\n\n${window.location.href}`);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
    setShowShareOptions(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    } catch (error) {
      console.error('Error copying link:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate form
    if (!customerName.trim()) {
      setError('Customer name is required');
      setLoading(false);
      return;
    }

    if (items.some(item => !item.description.trim() || item.quantity <= 0 || item.price <= 0)) {
      setError('All items must have description, quantity > 0, and price > 0');
      setLoading(false);
      return;
    }

    if (documentType === 'invoice' && !dueDate) {
      setError('A due date is required for invoices');
      setLoading(false);
      return;
    }

    if (isTryMode && attemptCount >= 2) {
      setShowSignupPrompt(true);
      setLoading(false);
      return;
    }

    try {
      if (isTryMode) {
        // Anonymous mode - generate receipt locally
        const receiptNumber = `TRY-${Date.now()}`;
        const total = calculateTotal();
        const receipt = {
          receiptNumber,
          type: documentType,
          customerName,
          items,
          subtotal: calculateSubtotal(),
          vat: calculateVat(),
          paymentMethod: documentType === 'invoice' ? 'Other' : paymentMethod,
          dueDate: documentType === 'invoice' ? dueDate : undefined,
          notes,
          terms,
          total,
          createdAt: new Date().toISOString(),
        };

        // Increment attempt count
        const newAttempts = attemptCount + 1;
        localStorage.setItem('receiptAttempts', newAttempts.toString());
        setAttemptCount(newAttempts);

        setGeneratedReceipt(receipt);
        setShowSignupPrompt(true);
      } else {
        // Authenticated mode - save to database
        const response = await fetch('/api/receipts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: documentType,
            customerName,
            items,
            paymentMethod,
            dueDate: documentType === 'invoice' ? dueDate : undefined,
            notes,
            terms,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data.error || 'Failed to create document');
          return;
        }

        // Redirect to the receipt view
        router.push(`/receipts/${data.receipt.receiptNumber}`);
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' && !isTryMode) {
    return (
      <div className="min-h-screen bg-primary">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
        </div>
      </div>
    );
  }

  if (!session && !isTryMode) {
    return null;
  }

  if (showSignupPrompt && isTryMode && attemptCount >= 2) {
    return (
      <div className="min-h-screen bg-primary">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-primary mb-4">You&apos;ve reached the free trial limit</h2>
            <p className="text-secondary mb-6">Create an account to generate unlimited receipts and invoices, then save and share them.</p>
            <div className="space-x-4">
              <Link
                href="/register"
                className="bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-accent"
              >
                Sign Up Now
              </Link>
              <Link
                href="/login"
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = calculateSubtotal();
  const total = calculateTotal();

  return (
    <div className="min-h-screen bg-primary">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary">
            {isTryMode ? 'Try Receiptr Free' : `Create New ${documentType === 'invoice' ? 'Invoice' : 'Receipt'}`}
          </h1>
          <p className="text-secondary mt-1">
            {isTryMode ? `Generate a ${documentType} (attempt ${attemptCount + 1} of 2)` : `Generate a branded ${documentType} for your customer`}
          </p>
        </div>

        {/* AI drafting */}
        <div className="mb-8 rounded-xl border border-color bg-secondary p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <SparklesIcon className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-medium text-primary">Describe it, we&apos;ll fill it in</h2>
          </div>
          <p className="text-sm text-secondary mb-4">
            Write what the {documentType} is for in your own words. AI drafts it below and highlights anything it still needs.
          </p>
          <textarea
            aria-label="Describe the receipt or invoice"
            className="w-full px-3 py-3 border border-color rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            rows={3}
            maxLength={2000}
            value={aiPrompt}
            onChange={(event) => setAiPrompt(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                generateWithAi();
              }
            }}
            placeholder="e.g. Invoice Tunde Bakare for a logo design at 50k and 3 social media flyers at 8k each, due in 2 weeks"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {[
              'Receipt for Amaka: 2 bags of rice at 75k each, paid by transfer',
              'Invoice Kemi Stores for website redesign, 450k, due end of month',
            ].map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setAiPrompt(example)}
                className="text-xs px-3 py-1 rounded-full border border-color text-secondary hover:text-primary hover:border-accent transition-colors"
              >
                {example}
              </button>
            ))}
            <button
              type="button"
              onClick={generateWithAi}
              disabled={aiLoading}
              className="ml-auto flex items-center gap-2 px-4 py-2 rounded-md font-medium bg-accent text-primary focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <SparklesIcon className={`w-4 h-4${aiLoading ? ' animate-pulse' : ''}`} />
              {aiLoading ? 'Drafting...' : aiFilled ? 'Regenerate' : 'Generate with AI'}
            </button>
          </div>
          {aiError && <p className="mt-3 text-sm text-red-600">{aiError}</p>}
          {aiFilled && !aiError && (
            <p className={`mt-3 text-sm ${outstanding.length ? 'text-amber-700' : 'text-green-700'}`}>
              {outstanding.length
                ? `Draft ready. Please add the ${outstanding.join(', ')} (highlighted below).`
                : 'Draft ready. Review the details below, then create.'}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-secondary p-6 rounded-lg shadow-sm">
            <label htmlFor="documentType" className="block text-sm font-medium text-secondary mb-2">
              Document type
            </label>
            <select
              id="documentType"
              className="w-full sm:w-72 px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
              value={documentType}
              onChange={(event) => {
                if (event.target.value === 'receipt' || event.target.value === 'invoice') {
                  setDocumentType(event.target.value);
                }
              }}
            >
              <option value="receipt">Receipt</option>
              <option value="invoice">Invoice</option>
            </select>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          {/* Customer Information */}
          <div className="bg-secondary p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-medium text-primary mb-4">Customer Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="customerName" className="block text-sm font-medium text-secondary mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  id="customerName"
                  className={`w-full px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent${attentionClass('customerName', customerName.trim())}`}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter customer name"
                  required
                />
              </div>
              {documentType === 'receipt' && <div>
                <label htmlFor="paymentMethod" className="block text-sm font-medium text-secondary mb-1">
                  Payment Method
                </label>
                <select
                  id="paymentMethod"
                  className="w-full px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="Transfer">Bank Transfer</option>
                  <option value="Other">Other</option>
                </select>
              </div>}
              {documentType === 'invoice' && <div>
                <label htmlFor="dueDate" className="block text-sm font-medium text-secondary mb-1">
                  Due date *
                </label>
                <input
                  id="dueDate"
                  type="date"
                  className={`w-full px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent${attentionClass('dueDate', dueDate)}`}
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  required
                />
              </div>}
            </div>
          </div>

          {/* Items */}
          <div className="bg-secondary p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium text-primary">Items</h2>
              <button
                type="button"
                onClick={addItem}
                className="px-4 py-2 rounded-md font-medium transition-colors duration-200 bg-primary text-primary hover:bg-secondary focus:ring-2 focus:ring-accent focus:ring-offset-2 text-sm"
              >
                Add Item
              </button>
            </div>

            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={index} className="flex flex-col md:flex-row gap-4 items-end">
                  <div className="flex-1">
                    <label htmlFor={`description-${index}`} className="block text-sm font-medium text-secondary mb-1">
                      Description *
                    </label>
                    <input
                      id={`description-${index}`}
                      type="text"
                      className={`w-full px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent${attentionClass(`items[${index}].description`, item.description.trim())}`}
                      value={item.description}
                      onChange={(e) => updateItem(index, 'description', e.target.value)}
                      placeholder="Item description"
                      required
                    />
                  </div>
                  <div className="w-full md:w-24">
                    <label htmlFor={`quantity-${index}`} className="block text-sm font-medium text-secondary mb-1">
                      Qty *
                    </label>
                    <input
                      id={`quantity-${index}`}
                      type="number"
                      min="1"
                      step="1"
                      className="w-full px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                      placeholder="1"
                      required
                    />
                  </div>
                  <div className="w-full md:w-32">
                    <label htmlFor={`price-${index}`} className="block text-sm font-medium text-secondary mb-1">
                      Price (₦) *
                    </label>
                    <input
                      id={`price-${index}`}
                      type="number"
                      min="0"
                      step="0.01"
                      className={`w-full px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent${attentionClass(`items[${index}].price`, item.price)}`}
                      value={item.price===0?'':item.price}
                      onChange={(e)=>{
                        const rawValue= e.target.value;
                        let newValue;

                        if (rawValue==='' || rawValue==='.'){newValue=0}
                        else { newValue= parseFloat(rawValue) || 0};
                        updateItem(index, 'price',newValue);}}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div className="w-full md:w-24">
                    <label className="block text-sm font-medium text-secondary mb-1">
                      Total
                    </label>
                    <div className="w-full px-3 py-2 border border-color rounded-md bg-primary">
                      ₦{(item.quantity * item.price).toLocaleString()}
                    </div>
                  </div>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="px-4 py-2 rounded-md font-medium transition-colors duration-200 bg-primary text-red-600 hover:bg-red-50 hover:text-red-700 focus:ring-2 focus:ring-accent focus:ring-offset-2 mb-0"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-secondary p-6 rounded-lg shadow-sm space-y-4">
            <h2 className="text-lg font-medium text-primary">Additional details</h2>
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-secondary mb-1">Note for customer</label>
              <textarea
                id="notes"
                className="w-full px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                maxLength={500}
                rows={2}
                placeholder="Optional message"
              />
            </div>
            {documentType === 'invoice' && <div>
              <label htmlFor="terms" className="block text-sm font-medium text-secondary mb-1">Payment terms</label>
              <textarea
                id="terms"
                className="w-full px-3 py-2 border border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
                value={terms}
                onChange={(event) => setTerms(event.target.value)}
                maxLength={1000}
                rows={3}
                placeholder="e.g. Payment due within 14 days"
              />
            </div>}
          </div>

          {/* Summary */}
          <div className="bg-secondary p-6 rounded-lg shadow-sm">
            <h2 className="text-lg font-medium text-primary mb-4">Summary</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-secondary">Subtotal:</span>
                <span className="font-medium">₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">VAT ({session?.user?.vatRate || 0}%):</span>
                <span className="font-medium">₦{calculateVat().toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 rounded-md font-medium transition-colors duration-200 bg-primary text-primary hover:bg-secondary focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-md font-medium transition-colors duration-200 bg-accent text-primary hover:bg-accent focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? `Creating ${documentType}...` : `Create ${documentType === 'invoice' ? 'Invoice' : 'Receipt'}`}
            </button>
          </div>

        </form>

        {/* Generated Receipt Preview */}
        {generatedReceipt && (
          <div className="mt-8">
            <h2 className="text-lg font-medium text-primary mb-4">{generatedReceipt.type === 'invoice' ? 'Invoice' : 'Receipt'} Preview</h2>
            <div className="bg-white shadow-lg border-2 border-gray-300 overflow-hidden max-w-sm mx-auto font-mono text-sm">
              <div className="p-4" id="receipt-content">
                {/* Header */}
                <div className="text-center mb-4 border-b-2 border-dashed border-gray-400 pb-2">
                            <div className="font-bold text-lg mb-1">{generatedReceipt.type === 'invoice' ? 'INVOICE' : 'RECEIPT'}</div>
                  <div className="text-xs">#{generatedReceipt.receiptNumber}</div>
                  <div className="text-xs">{new Date(generatedReceipt.createdAt).toLocaleDateString()} {new Date(generatedReceipt.createdAt).toLocaleTimeString()}</div>
                  {generatedReceipt.type === 'invoice' && generatedReceipt.dueDate && (
                    <div className="text-xs">Due {new Date(`${generatedReceipt.dueDate}T00:00:00`).toLocaleDateString()}</div>
                  )}
                </div>

                {/* Customer Info */}
                <div className="mb-4">
                  <div className="text-xs">
                    <span className="font-semibold">Customer:</span> {generatedReceipt.customerName}
                  </div>
                </div>

                {/* Items */}
                <div className="mb-4">
                  <div className="border-t border-b border-dashed border-gray-400 py-2">
                    {generatedReceipt.items.map((item: Item, index: number) => (
                      <div key={index} className="mb-2">
                        <div className="flex justify-between text-xs">
                          <span className="flex-1">{item.description}</span>
                          <span className="ml-2">x{item.quantity}</span>
                        </div>
                        <div className="flex justify-between text-xs font-semibold">
                          <span>@ ₦{item.price.toLocaleString()}</span>
                          <span>₦{(item.quantity * item.price).toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="border-t border-dashed border-gray-400 pt-2">
                  <div className="flex justify-between text-xs mb-1">
                    <span>SUBTOTAL:</span>
                    <span>₦{generatedReceipt.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs mb-1">
                    <span>VAT ({session?.user?.vatRate || 0}%):</span>
                    <span>₦{generatedReceipt.vat.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold mb-1">
                    <span>TOTAL:</span>
                    <span>₦{generatedReceipt.total.toLocaleString()}</span>
                  </div>
                  {generatedReceipt.type === 'receipt' && <div className="text-xs text-center mb-2">
                    Payment: {generatedReceipt.paymentMethod}
                  </div>}
                </div>

                {generatedReceipt.notes && <p className="text-xs my-2">{generatedReceipt.notes}</p>}
                {generatedReceipt.type === 'invoice' && generatedReceipt.terms && (
                  <p className="text-xs my-2 whitespace-pre-line">{generatedReceipt.terms}</p>
                )}

                {/* Footer */}
                <div className="text-center border-t border-dashed border-gray-400 pt-2">
                  <div className="text-xs mb-1">Thank you for your business!</div>
                  <div className="text-xs mt-2">================================</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6">
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  title={`Print ${generatedReceipt.type === 'invoice' ? 'Invoice' : 'Receipt'}`}
                >
                  <PrinterIcon className="w-5 h-5" />
                  <span className="hidden sm:inline">Print</span>
                </button>

                <button
                  onClick={handleDownloadImage}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  title="Download as Image"
                >
                  <PhotoIcon className="w-5 h-5" />
                  <span className="hidden sm:inline">Download Image</span>
                </button>

                <div className="relative share-dropdown">
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                    title="Share Receipt"
                  >
                    <ShareIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">Share</span>
                  </button>

                  {showShareOptions && (
                    <div className="absolute top-full mt-2 right-0 bg-white border border-gray-300 rounded-lg shadow-lg z-10 min-w-48">
                      <button
                        onClick={shareToWhatsApp}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100"
                      >
                        <span className="text-green-600 text-lg">📱</span>
                        <span>WhatsApp</span>
                      </button>
                      <button
                        onClick={shareToFacebook}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100"
                      >
                        <span className="text-blue-600 text-lg">📘</span>
                        <span>Facebook</span>
                      </button>
                      <button
                        onClick={shareToTwitter}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3 border-b border-gray-100"
                      >
                        <span className="text-blue-400 text-lg">🐦</span>
                        <span>Twitter</span>
                      </button>
                      <button
                        onClick={shareViaEmail}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center gap-3"
                      >
                        <span className="text-gray-600 text-lg">✉️</span>
                        <span>Email</span>
                      </button>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  title="Copy Link"
                >
                  <LinkIcon className="w-5 h-5" />
                  <span className="hidden sm:inline">Copy Link</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CreateReceipt() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-primary">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
        </div>
      </div>
    }>
      <CreateReceiptContent />
    </Suspense>
  );
}