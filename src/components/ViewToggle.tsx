import { useNavigate, useLocation } from 'react-router-dom';

export function ViewToggle() {
  const navigate = useNavigate();
  const location = useLocation();
  const isChw = location.pathname === '/chw';
  const isSupervisor = location.pathname === '/supervisor';

  return (
    <div className="inline-flex items-center gap-1 p-1 bg-[#F4F5F7] dark:bg-[#0B1628] rounded-full border border-[#DFE1E6] dark:border-[#2C3E5D]">
      <button
        onClick={() => navigate('/chw')}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all touch-target ${
          isChw
            ? 'bg-white dark:bg-[#1C2A43] text-[#00875A] shadow-sm'
            : 'text-[#6B778C] dark:text-[#A5ADBA] hover:text-[#172B4D] dark:hover:text-white'
        }`}
      >
        CHW
      </button>
      <button
        onClick={() => navigate('/supervisor')}
        className={`px-4 py-2 rounded-full text-sm font-semibold transition-all touch-target ${
          isSupervisor
            ? 'bg-white dark:bg-[#1C2A43] text-[#0052CC] shadow-sm'
            : 'text-[#6B778C] dark:text-[#A5ADBA] hover:text-[#172B4D] dark:hover:text-white'
        }`}
      >
        Supervisor
      </button>
    </div>
  );
}
