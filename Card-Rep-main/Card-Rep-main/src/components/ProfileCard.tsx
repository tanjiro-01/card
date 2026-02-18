import { useState } from 'react';
import { UserPlus, UserCheck } from 'lucide-react';

interface ProfileCardProps {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
}

export default function ProfileCard({ name, role, description, avatar }: ProfileCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);

  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="h-32 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 group-hover:from-blue-500 group-hover:via-blue-600 group-hover:to-blue-700 transition-all duration-300" />

      <div className="px-6 pb-6">
        <div className="flex items-end justify-between -mt-16 mb-4">
          <div className="relative">
            <div className="w-28 h-28 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
              <img
                src={avatar}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <button
            onClick={toggleFollow}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md ${
              isFollowing
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isFollowing ? (
              <>
                <UserCheck size={18} />
                <span>Following</span>
              </>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Follow</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900">{name}</h3>
          <p className="text-blue-600 font-medium">{role}</p>
          <p className="text-gray-600 leading-relaxed pt-2">{description}</p>
        </div>
      </div>
    </div>
  );
}
