import { useState } from 'react';
import { ArrowLeft, User, Mail, Phone, CreditCard, CheckCircle, X, QrCode, Download } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AuthForm } from '../components/AuthForm';
import { razorpayService } from './razorpayService';

export default function EnrollmentPage({ program, onNavigate }: { program?: any; onNavigate: (page: string) => void }) {
  const { user, userProfile } = useAuth();
  const [step, setStep] = useState(1);
  const [showAuth, setShowAuth] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: program?.name || '',
    answers: {} as Record<string, string>
  });
  const [paymentStatus, setPaymentStatus] = useState<'processing' | 'success' | 'failed' | null>(null);
  const [transactionId, setTransactionId] = useState<string>('');

  const questions = [
    { id: 'experience', question: 'Do you have any prior SSB experience?', type: 'radio', options: ['Yes', 'No'] },
    { id: 'preferred_date', question: 'Preferred batch start date?', type: 'date' },
    { id: 'motivation', question: 'What motivates you to join SSB?', type: 'textarea' },
    { id: 'challenges', question: 'Any specific challenges you face?', type: 'textarea' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value }
    }));
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handlePayment = async (paymentMethod: 'card' | 'upi') => {
    setPaymentStatus('processing');

    try {
      await handleRazorpayPayment();
    } catch (error) {
      console.error('Payment error:', error);
      setPaymentStatus('failed');
    }
  };

  const handleRazorpayPayment = async () => {
    try {
      const receipt = razorpayService.generateReceipt();
      setTransactionId(receipt);

      const orderData = {
        amount: 25000, // ₹25,000 in rupees
        currency: 'INR',
        receipt,
        notes: {
          userId: user?.uid || 'guest_user',
          program: program?.name || 'SSB Training',
          email: formData.email || userProfile?.email || '',
        },
      };

      const order = await razorpayService.createOrder(orderData);

      const options = {
        key: razorpayService.getKeyId(),
        amount: order.amount,
        currency: order.currency,
        name: 'Enlift Hub',
        description: `Enrollment for ${program?.name || 'SSB Training Program'}`,
        order_id: order.id,
        prefill: {
          name: formData.name || (userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : ''),
          email: formData.email || userProfile?.email || '',
          contact: formData.phone || userProfile?.phone || '',
        },
        theme: {
          color: '#2563eb',
        },
        handler: function (response: any) {
          // Handle successful payment
          console.log('Payment successful:', response);
          setPaymentStatus('success');
        },
        modal: {
          ondismiss: function () {
            setPaymentStatus('failed');
          },
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Razorpay payment error:', error);
      setPaymentStatus('failed');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Information</h2>
              <p className="text-gray-600">Please fill in your details</p>
            </div>

            <div className="space-y-4">
              {userProfile ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">Welcome back, {userProfile.firstName}!</p>
                  <p className="text-green-700 text-sm">Your information has been pre-filled from your profile.</p>
                </div>
              ) : null}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    disabled={!!userProfile}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    value={userProfile?.email || formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    disabled={!!userProfile}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    value={userProfile?.phone || formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    disabled={!!userProfile}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Program Details</h2>
              <p className="text-gray-600">Confirm your selected program</p>
            </div>

            {program && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">{program.name}</h3>
                <div className="space-y-2 text-sm text-blue-800">
                  <p><strong>Duration:</strong> {program.duration}</p>
                  <p><strong>Mode:</strong> {program.mode}</p>
                  <p><strong>Timings:</strong> {program.timing}</p>
                </div>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Additional Questions</h2>
              <p className="text-gray-600">Help us understand your needs better</p>
            </div>

            <div className="space-y-6">
              {questions.map((q, index) => (
                <div key={q.id} className="bg-gray-50 rounded-lg p-4">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    {index + 1}. {q.question}
                  </label>

                  {q.type === 'radio' && q.options && (
                    <div className="space-y-2">
                      {q.options.map(option => (
                        <label key={option} className="flex items-center">
                          <input
                            type="radio"
                            name={q.id}
                            value={option}
                            checked={formData.answers[q.id] === option}
                            onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                            className="mr-3"
                          />
                          <span className="text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {q.type === 'date' && (
                    <input
                      type="date"
                      value={formData.answers[q.id] || ''}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  )}

                  {q.type === 'textarea' && (
                    <textarea
                      value={formData.answers[q.id] || ''}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your answer..."
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment</h2>
              <p className="text-gray-600">Complete your enrollment</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-gray-900 mb-2">₹25,000</div>
                <div className="text-gray-600">Total Amount</div>
              </div>


              <div className="space-y-4">
                <button
                  onClick={() => handlePayment('card')}
                  disabled={paymentStatus === 'processing'}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-colors"
                >
                  <CreditCard className="h-5 w-5" />
                  {paymentStatus === 'processing' ? 'Processing...' : 'Pay with Debit/Credit Card'}
                </button>

                <button
                  onClick={() => handlePayment('upi')}
                  disabled={paymentStatus === 'processing'}
                  className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-colors"
                >
                  <QrCode className="h-5 w-5" />
                  {paymentStatus === 'processing' ? 'Processing...' : 'Pay with UPI/PhonePe'}
                </button>
              </div>
            </div>

            {paymentStatus === 'success' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-900 mb-2">Payment Successful!</h3>
                <p className="text-green-700 mb-4">Your enrollment has been confirmed.</p>
                <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 mx-auto">
                  <Download className="h-4 w-4" />
                  Download Receipt
                </button>
              </div>
            )}

            {paymentStatus === 'failed' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <X className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-red-900 mb-2">Payment Failed</h3>
                <p className="text-red-700 mb-4">
                  Payment could not be initiated. Please check your connection and try again.
                  {transactionId && (
                    <span className="block text-sm mt-2">
                      Transaction ID: {transactionId}
                    </span>
                  )}
                </p>
                <div className="space-y-2">
                  <button
                    onClick={() => setPaymentStatus(null)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg"
                  >
                    Try Again
                  </button>
                  <button
                    onClick={() => window.location.reload()}
                    className="w-full bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg"
                  >
                    Refresh Page
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (showAuth) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <AuthForm onSuccess={() => setShowAuth(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <button
            onClick={() => onNavigate('programs')}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Programs
          </button>

          {!user && (
            <div className="mb-4 text-center">
              <p className="text-gray-600 mb-2">Please log in or register to continue with enrollment</p>
              <button
                onClick={() => setShowAuth(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg"
              >
                Login / Register
              </button>
            </div>
          )}

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4].map((stepNum) => (
                <div
                  key={stepNum}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    stepNum <= step
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {stepNum}
                </div>
              ))}
            </div>
            <div className="text-sm text-gray-600">
              Step {step} of 4
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        {renderStep()}

        {/* Navigation */}
        {step < 4 && paymentStatus !== 'success' && (
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={nextStep}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
            >
              Next
            </button>
          </div>
        )}

        {paymentStatus === 'success' && (
          <div className="text-center mt-8">
            <button
              onClick={() => onNavigate('home')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
            >
              Return to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}