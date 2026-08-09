// This component displays details for a single rocket
const RocketCard = ({ rocket }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-colors duration-300 shadow-lg flex flex-col">
      {/* Rocket Image */}
      <img 
        src={rocket.flickr_images[0]} 
        alt={rocket.name} 
        className="w-full h-64 object-cover"
      />
      
      {/* Rocket Details */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-2xl font-bold text-white">{rocket.name}</h2>
          
          {/* Badge showing if the rocket is active or inactive */}
          <span className={`px-3 py-1 text-xs rounded-full font-semibold ${
            rocket.active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
          }`}>
            {rocket.active ? 'Active' : 'Inactive'}
          </span>
        </div>
        
        <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-3">
          {rocket.description}
        </p>
        
        {/* Rocket Stats Grid */}
        <div className="grid grid-cols-2 gap-4 text-sm mt-auto border-t border-slate-700 pt-4">
          <div>
            <p className="text-gray-500 uppercase text-xs tracking-wider">Height</p>
            <p className="text-white font-medium">{rocket.height.meters} m</p>
          </div>
          <div>
            <p className="text-gray-500 uppercase text-xs tracking-wider">Mass</p>
            <p className="text-white font-medium">{rocket.mass.kg.toLocaleString()} kg</p>
          </div>
          <div>
            <p className="text-gray-500 uppercase text-xs tracking-wider">First Flight</p>
            <p className="text-white font-medium">{rocket.first_flight}</p>
          </div>
          <div>
            <p className="text-gray-500 uppercase text-xs tracking-wider">Cost / Launch</p>
            <p className="text-white font-medium">${(rocket.cost_per_launch / 1000000).toFixed(1)}M</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RocketCard;