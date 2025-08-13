import React from 'react';
import { useState } from 'react';
import { SearchPage } from './components/SearchPage';
import { MemberDetails } from './components/MemberDetails';
import { InstallButton } from './components/InstallButton';
import { Member } from './types/Member';

function App() {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  const handleMemberSelect = (member: Member) => {
    setSelectedMember(member);
  };

  const handleBack = () => {
    setSelectedMember(null);
  };

  return (
    <div>
      <InstallButton />
      {selectedMember ? (
        <MemberDetails member={selectedMember} onBack={handleBack} />
      ) : (
        <SearchPage onMemberSelect={handleMemberSelect} />
      )}
    </div>
  );
}

export default App;
