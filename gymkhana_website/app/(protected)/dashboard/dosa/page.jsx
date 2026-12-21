import React from "react";
import Link from "next/link";
import RingStat from "@/components/dashboard/RingStat";
import { query } from "@/config/db";
import { FaClock, FaExclamationCircle, FaCheckCircle, FaArrowRight, FaFileSignature, FaTimesCircle, FaChevronRight } from "react-icons/fa";

// 1. Fetch Stats & Pending Files
async function getStats() {
  const statsQuery = `
    SELECT
      COUNT(*) FILTER (WHERE current_stage = 'DOSA_REVIEW') as pending_count,
      COUNT(*) FILTER (WHERE current_stage = 'DOSA_REVIEW' AND priority = 'URGENT') as urgent_count,
      COUNT(*) FILTER (WHERE current_stage = 'APPROVED') as approved_total
    FROM proposals;
  `;
  
  const pendingFilesQuery = `
    SELECT 
        proposals.id, 
        proposals.title, 
        users.name as creator_name, 
        proposals.created_at,
        proposals.priority
    FROM proposals 
    LEFT JOIN users ON proposals.created_by = users.id
    WHERE current_stage = 'DOSA_REVIEW'
    ORDER BY priority = 'URGENT' DESC, proposals.created_at ASC LIMIT 5;
  `;

  const [statsRes, filesRes] = await Promise.all([query(statsQuery), query(pendingFilesQuery)]);
  return { stats: statsRes.rows[0], pendingFiles: filesRes.rows };
}

export default async function DosaOverview() {
  const { stats, pendingFiles } = await getStats();
  const ringTotal = Number(stats.pending_count || 0) + Number(stats.approved_total || 0);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 pb-20">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">Dean's Dashboard</h1>
        <p className="text-sm md:text-base text-gray-400 mt-1">Final approval required for the following files.</p>
      </div>

      {/* --- STATS CARDS --- */}
      {/* Mobile: Grid-cols-2 (Compact) | Desktop: Grid-cols-3 (Normal) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
        <StatsCard total={ringTotal} 
            icon={<FaExclamationCircle />} 
            color="text-yellow-500" 
            title="Pending Action" 
            value={stats.pending_count} 
            label="files waiting" 
        />
        <StatsCard total={ringTotal} 
            icon={<FaClock />} 
            color="text-red-500" 
            title="Urgent Priority" 
            value={stats.urgent_count} 
            label="high priority" 
            isUrgent 
        />
        {/* On mobile, make the 3rd card span full width to look better */}
        <div className="col-span-2 md:col-span-1">
            <StatsCard total={ringTotal} 
                icon={<FaCheckCircle />} 
                color="text-green-500" 
                title="Total Approved" 
                value={stats.approved_total} 
                label="this semester" 
            />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <PendingList files={pendingFiles} role="dosa" />
        <QuickGuide />
      </div>
    </div>
  );
}

// --- REUSABLE COMPONENTS ---

const StatsCard = (props) => <RingStat {...props} />;

const PendingList = ({ files, role }) => (
  <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 md:p-6">
    <div className="flex justify-between items-center mb-4 md:mb-6">
      <h3 className="text-lg font-bold text-white flex items-center gap-2">
          Approval Queue
      </h3>
      <Link href={`/dashboard/${role}/files`} className="text-xs text-gray-400 hover:text-white flex items-center gap-1">
          View All <FaArrowRight />
      </Link>
    </div>
    
    <div className="space-y-3">
      {files.length === 0 ? (
          <div className="text-center py-10 bg-gray-950/30 rounded-xl border border-dashed border-gray-800">
              <FaCheckCircle className="mx-auto text-gray-700 text-2xl mb-2" />
              <p className="text-gray-500 text-sm">All caught up! No pending files.</p>
          </div>
      ) : (
        files.map(file => (
          <div 
            key={file.id} 
            className="group flex items-center justify-between p-3 md:p-4 bg-gray-950/50 rounded-xl border border-gray-800 hover:border-yellow-500/30 transition-all"
          >
            {/* Left Content (Truncating for mobile) */}
            <div className="min-w-0 flex-1 pr-3"> 
              <div className="flex items-center gap-2 mb-0.5">
                  {file.priority === 'URGENT' && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0"></span>}
                  <h4 className="text-white font-medium text-sm truncate">
                      {file.title}
                  </h4>
              </div>
              <p className="text-xs text-gray-500 truncate">From: {file.creator_name?.split(' ')[0]}</p>
            </div>

            {/* Right Action Button */}
            <Link 
               href={`/dashboard/${role}/files/${file.id}`}
               className="shrink-0 px-3 py-1.5 bg-yellow-500 text-gray-900 text-xs font-bold rounded-lg hover:bg-yellow-400 active:scale-95 transition-all"
            >
               Decide
            </Link>
          </div>
        ))
      )}
    </div>
  </div>
);

const QuickGuide = () => (
  <div className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 rounded-2xl p-5 md:p-6 flex flex-col justify-center">
    <h3 className="text-lg font-bold text-white mb-4">Authority Guide</h3>
    <ul className="space-y-4 text-sm text-gray-400">
      <li className="flex gap-3">
        <div className="bg-gray-800 p-2 rounded text-green-500 shrink-0 h-fit"><FaFileSignature /></div>
        <div>
            <strong className="text-gray-200 block mb-0.5">Approve</strong>
            <span className="text-xs leading-relaxed">Finalizes the document and notifies the student immediately.</span>
        </div>
      </li>
      <li className="flex gap-3">
        <div className="bg-gray-800 p-2 rounded text-red-500 shrink-0 h-fit"><FaTimesCircle /></div>
        <div>
            <strong className="text-gray-200 block mb-0.5">Reject</strong>
            <span className="text-xs leading-relaxed">Stops the proposal. You must provide a mandatory remark.</span>
        </div>
      </li>
    </ul>
  </div>
);