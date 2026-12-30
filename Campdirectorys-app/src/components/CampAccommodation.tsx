import React from 'react';

interface AccommodationItem {
  id: string;
  name: string;
  note?: string;
}

interface CampAccommodationProps {
  accommodations?: AccommodationItem[];
  selectedAcc: string;
  setSelectedAcc: (id: string) => void;
}

export const CampAccommodation: React.FC<CampAccommodationProps> = ({
  accommodations,
  selectedAcc,
  setSelectedAcc,
}) => {
  if (!accommodations || accommodations.length === 0) return null;

  return (
    <div className="mb-8 space-y-3">
      <h4 className="font-serif font-bold text-xl text-[#33261C] mb-2">Akomodasi</h4>
      <div className="space-y-3 text-sm text-gray-800">
        {accommodations.map((acc) => (
          <label key={acc.id} className="flex items-center gap-3 cursor-pointer hover:text-black group">
            <input 
              type="radio" 
              name="accommodation" 
              value={acc.id} 
              checked={selectedAcc === acc.id}
              onChange={() => setSelectedAcc(acc.id)}
              className="w-4 h-4 accent-[#8F703C] cursor-pointer" 
            />
            <span className="font-medium group-hover:underline">
              {acc.name} <span className="text-gray-500 font-normal">{acc.note}</span>
            </span>
          </label>
        ))}
      </div>
    </div>
  );
};