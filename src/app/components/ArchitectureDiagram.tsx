import {
  Watch,
  Smartphone,
  Database,
  Zap,
  Bell,
  Server,
  Cloud,
} from 'lucide-react';

export default function ArchitectureDiagram() {
  return (
    <div className='space-y-4'>
      {/* Wearable Devices Layer */}
      <div className='flex items-center gap-3'>
        <div className='flex-shrink-0 w-32 bg-gradient-to-r from-[#005088] to-[#00A6B2] text-white rounded-lg p-3 text-center'>
          <Watch className='w-6 h-6 mx-auto mb-1' />
          <div className='text-xs font-medium'>Thiết Bị Đeo</div>
        </div>
        <div className='flex-1 flex items-center'>
          <div className='h-0.5 bg-[#00A6B2] flex-1'></div>
          <div className='w-2 h-2 bg-[#00A6B2] rotate-45 translate-x-[-4px]'></div>
        </div>
      </div>

      {/* Mobile App Layer */}
      <div className='flex items-center gap-3'>
        <div className='flex-shrink-0 w-32 bg-white border-2 border-[#00A6B2] text-[#005088] rounded-lg p-3 text-center'>
          <Smartphone className='w-6 h-6 mx-auto mb-1 text-[#00A6B2]' />
          <div className='text-xs font-medium'>Ứng Dụng Flutter</div>
        </div>
        <div className='flex-1 flex items-center'>
          <div className='h-0.5 bg-[#00A6B2] flex-1'></div>
          <div className='w-2 h-2 bg-[#00A6B2] rotate-45 translate-x-[-4px]'></div>
        </div>
      </div>

      {/* Backend Services Layer */}
      <div className='flex items-center gap-3'>
        <div className='flex-shrink-0 w-32 bg-gradient-to-r from-[#005088] to-[#00A6B2] text-white rounded-lg p-3 text-center'>
          <Server className='w-6 h-6 mx-auto mb-1' />
          <div className='text-xs font-medium'>Dịch Vụ Go</div>
        </div>
        <div className='flex-1 grid grid-cols-2 gap-2 text-xs'>
          <div className='bg-[#005088]/5 border border-[#005088]/20 rounded p-2 text-center'>
            Dịch Vụ Xác Thực
          </div>
          <div className='bg-[#005088]/5 border border-[#005088]/20 rounded p-2 text-center'>
            Dịch Vụ Dữ Liệu
          </div>
          <div className='bg-[#005088]/5 border border-[#005088]/20 rounded p-2 text-center'>
            Dịch Vụ AI
          </div>
          <div className='bg-[#005088]/5 border border-[#005088]/20 rounded p-2 text-center'>
            Dịch Vụ Cảnh Báo
          </div>
        </div>
      </div>

      {/* Event Streaming Layer */}
      <div className='flex items-center gap-3'>
        <div className='flex-shrink-0 w-32 bg-gradient-to-r from-[#00A6B2] to-[#005088] text-white rounded-lg p-3 text-center'>
          <Zap className='w-6 h-6 mx-auto mb-1' />
          <div className='text-xs font-medium'>Apache Kafka</div>
        </div>
        <div className='flex-1 text-xs text-gray-600 italic'>
          Giao tiếp không đồng bộ dựa trên sự kiện
        </div>
      </div>

      {/* Database Layer */}
      <div className='flex items-center gap-3'>
        <div className='flex-shrink-0 w-32 bg-gradient-to-r from-[#005088] to-[#00A6B2] text-white rounded-lg p-3 text-center'>
          <Database className='w-6 h-6 mx-auto mb-1' />
          <div className='text-xs font-medium'>TimescaleDB</div>
        </div>
        <div className='flex-1 text-xs text-gray-600 italic'>
          PostgreSQL được tối ưu hóa chuỗi thời gian
        </div>
      </div>

      {/* Notification Layer */}
      <div className='flex items-center gap-3'>
        <div className='flex-shrink-0 w-32 bg-white border-2 border-[#00A6B2] text-[#005088] rounded-lg p-3 text-center'>
          <Bell className='w-6 h-6 mx-auto mb-1 text-[#00A6B2]' />
          <div className='text-xs font-medium'>Thông Báo</div>
        </div>
        <div className='flex-1 text-xs text-gray-600 italic'>
          Cảnh báo đẩy, SMS, Email
        </div>
      </div>

      {/* Cloud Infrastructure */}
      <div className='mt-4 bg-[#00A6B2]/5 border border-[#00A6B2]/30 rounded-lg p-3 flex items-center gap-3'>
        <Cloud className='w-6 h-6 text-[#00A6B2] flex-shrink-0' />
        <div className='text-xs text-gray-700'>
          <span className='font-medium'>Triển Khai Gốc Đám Mây:</span> Các vi
          dịch vụ được đóng gói với mở rộng theo chiều ngang
        </div>
      </div>
    </div>
  );
}
