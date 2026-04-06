import { cn } from "@/lib/utils"

export default function ProfileSidebar({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'personal-info', label: 'Personal Information', icon: '' },
    { id: 'my-cars', label: 'My Cars', icon: '' },
    { id: 'my-bids', label: 'My Bids', icon: '' },
    { id: 'wishlist', label: 'Wishlist', icon: '' }
  ]

  return (
    <div className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-gray-200">
      <div className="p-4 md:p-6">
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex-shrink-0 md:w-full text-left px-3 md:px-4 py-2 md:py-3 rounded-lg transition-colors flex items-center space-x-2 md:space-x-3 text-sm md:text-base",
                activeTab === tab.id
                  ? "bg-blue-50 text-indigo-700 border-b-2 md:border-b-0 md:border-r-4 border-yellow-500"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
              )}
            >
              <span className="text-lg">{tab.icon}</span>
              <span className="font-medium whitespace-nowrap">{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}