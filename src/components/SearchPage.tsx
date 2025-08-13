import React, { useState, useMemo } from 'react';
import { Search, Users, Calendar, Phone, MapPin } from 'lucide-react';
import { Member } from '../types/Member';
import { members } from '../data/members';

interface SearchPageProps {
  onMemberSelect: (member: Member) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ onMemberSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMembers = useMemo(() => {
    if (!searchTerm.trim()) return [];
    
    return members.filter(member =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.membershipNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b-4 border-orange-500">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Users className="w-12 h-12 text-orange-600 mr-3" />
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  खान्देश गाडी लोहार समाज मंडळ
                </h1>
                <p className="text-lg text-orange-600 font-semibold">पुणे</p>
              </div>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              सदस्यांची माहिती शोधण्यासाठी खालील सर्च बारमध्ये नाव किंवा सदस्यत्व क्रमांक टाका
            </p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="text"
              placeholder="सदस्याचे नाव किंवा सदस्यत्व क्रमांक शोधा..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Search Results */}
        {searchTerm.trim() && (
          <div className="space-y-4">
            {filteredMembers.length > 0 ? (
              <>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  शोध परिणाम ({filteredMembers.length})
                </h2>
                {filteredMembers.map((member) => (
                  <div
                    key={member.id}
                    onClick={() => onMemberSelect(member)}
                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer border-l-4 border-orange-500 hover:border-orange-600"
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-800 mb-2">
                            {member.name}
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-2 text-orange-500" />
                              <span>सदस्यत्व: {member.membershipNumber}</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2 text-orange-500" />
                              <span>{member.yearsOfMembership} वर्षे सदस्य</span>
                            </div>
                            <div className="flex items-center">
                              <Phone className="w-4 h-4 mr-2 text-orange-500" />
                              <span>{member.contactNumber}</span>
                            </div>
                          </div>
                          {member.address && (
                            <div className="flex items-center mt-2 text-sm text-gray-600">
                              <MapPin className="w-4 h-4 mr-2 text-orange-500" />
                              <span>{member.address}</span>
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-orange-600">
                            ₹{member.totalAmount.toLocaleString('hi-IN')}
                          </div>
                          <div className="text-sm text-gray-500">एकूण रक्कम</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  कोणतेही परिणाम सापडले नाहीत
                </h3>
                <p className="text-gray-500">
                  कृपया वेगळे नाव किंवा सदस्यत्व क्रमांक वापरून पुन्हा प्रयत्न करा
                </p>
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        {!searchTerm.trim() && (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <Users className="w-16 h-16 text-orange-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              सदस्य शोधण्यासाठी वरील सर्च बार वापरा
            </h3>
            <p className="text-gray-500">
              सदस्याचे संपूर्ण तपशील पाहण्यासाठी त्यांच्या नावावर क्लिक करा
            </p>
          </div>
        )}
      </div>
    </div>
  );
};