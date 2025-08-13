import React from 'react';
import { 
  ArrowLeft, 
  User, 
  Calendar, 
  CreditCard, 
  Phone, 
  MapPin, 
  TrendingUp,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Member } from '../types/Member';

interface MemberDetailsProps {
  member: Member;
  onBack: () => void;
}

export const MemberDetails: React.FC<MemberDetailsProps> = ({ member, onBack }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'partial':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid':
        return 'भरलेले';
      case 'pending':
        return 'बाकी';
      case 'partial':
        return 'अर्धवट';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-red-100 text-red-800';
      case 'partial':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const joinDate = new Date(member.joinDate);
  const formattedJoinDate = joinDate.toLocaleDateString('hi-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b-4 border-orange-500">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <button
            onClick={onBack}
            className="flex items-center text-orange-600 hover:text-orange-700 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            परत जा
          </button>
          <div className="flex items-center">
            <User className="w-10 h-10 text-orange-600 mr-4" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{member.name}</h1>
              <p className="text-lg text-orange-600">सदस्यत्व क्रमांक: {member.membershipNumber}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Member Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {/* Total Amount Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">एकूण रक्कम</h3>
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <div className="text-3xl font-bold text-green-600">
                ₹{member.totalAmount.toLocaleString('hi-IN')}
              </div>
            </div>

            {/* Membership Duration Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">सदस्यत्व कालावधी</h3>
                <Calendar className="w-6 h-6 text-blue-500" />
              </div>
              <div className="space-y-3">
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {member.yearsOfMembership} वर्षे
                  </div>
                  <div className="text-sm text-gray-500">सदस्य म्हणून</div>
                </div>
                <div className="pt-3 border-t border-gray-100">
                  <div className="text-sm text-gray-600">
                    <strong>सामील झाल्याची तारीख:</strong>
                  </div>
                  <div className="text-sm font-medium text-gray-800">
                    {formattedJoinDate}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Info Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-purple-500">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">संपर्क माहिती</h3>
              <div className="space-y-3">
                {member.contactNumber && (
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-purple-500 mr-3" />
                    <span className="text-gray-700">{member.contactNumber}</span>
                  </div>
                )}
                {member.address && (
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-purple-500 mr-3 mt-0.5" />
                    <span className="text-gray-700">{member.address}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Payment History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-800">गेल्या ५ वर्षांचा पेमेंट इतिहास</h3>
                <CreditCard className="w-6 h-6 text-orange-500" />
              </div>
              
              <div className="space-y-4">
                {member.lastFiveYearsPayments.map((payment, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                        <Calendar className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800">वर्ष {payment.year}</div>
                        <div className="text-sm text-gray-500">वार्षिक सदस्यत्व फी</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-bold text-lg text-gray-800">
                          ₹{payment.amount.toLocaleString('hi-IN')}
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        {getStatusIcon(payment.status)}
                        <span className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(payment.status)}`}>
                          {getStatusText(payment.status)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-xl">
                    <div className="text-2xl font-bold text-green-600">
                      {member.lastFiveYearsPayments.filter(p => p.status === 'paid').length}
                    </div>
                    <div className="text-sm text-green-700">भरलेले</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-xl">
                    <div className="text-2xl font-bold text-red-600">
                      {member.lastFiveYearsPayments.filter(p => p.status === 'pending').length}
                    </div>
                    <div className="text-sm text-red-700">बाकी</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-xl">
                    <div className="text-2xl font-bold text-yellow-600">
                      {member.lastFiveYearsPayments.filter(p => p.status === 'partial').length}
                    </div>
                    <div className="text-sm text-yellow-700">अर्धवट</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};