import {
  Heart,
  Droplet,
  Users,
  Workflow,
  Database,
  Smartphone,
} from 'lucide-react';
import HeartRateChart from './HeartRateChart';
import SpO2Gauge from './SpO2Gauge';
import TechStack from './TechStack';

export default function Column2() {
  return (
    <div className='space-y-6'>
      {/* Section Title */}
      <div className='border-l-4 border-[#00A6B2] pl-4'>
        <h2 className='text-3xl font-bold text-[#005088]'>
          Triển Khai Kỹ Thuật
        </h2>
      </div>

      {/* Event-Driven Architecture */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-10 h-10 bg-[#00A6B2]/10 rounded-lg flex items-center justify-center'>
            <Workflow className='w-6 h-6 text-[#00A6B2]' />
          </div>
          <h3 className='text-xl font-semibold text-[#005088]'>
            Kiến Trúc Dựa Trên Sự Kiện
          </h3>
        </div>
        <div className='text-gray-700 space-y-2 text-sm leading-relaxed'>
          <p>
            <span className='font-medium text-[#005088]'>
              Giao Tiếp Không Đồng Bộ:
            </span>{' '}
            Các vi dịch vụ giao tiếp qua các luồng sự kiện Apache Kafka, cho
            phép kết nối lỏng lẻo và khả năng mở rộng cao.
          </p>
          <p>
            <span className='font-medium text-[#005088]'>
              Các Vi Dịch Vụ Có Thể Mở Rộng:
            </span>{' '}
            Các dịch vụ độc lập cho xác thực, xử lý dữ liệu, phân tích AI và
            thông báo có thể mở rộng theo chiều ngang.
          </p>
          <p>
            <span className='font-medium text-[#005088]'>
              Thiết Kế Tách Rời:
            </span>{' '}
            Các dịch vụ xuất bản và đăng ký các sự kiện mà không có sự phụ thuộc
            trực tiếp, cải thiện khả năng phục hồi của hệ thống.
          </p>
        </div>
      </div>

      {/* TimescaleDB */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-10 h-10 bg-[#00A6B2]/10 rounded-lg flex items-center justify-center'>
            <Database className='w-6 h-6 text-[#00A6B2]' />
          </div>
          <h3 className='text-xl font-semibold text-[#005088]'>TimescaleDB</h3>
        </div>
        <div className='text-gray-700 space-y-2 text-sm leading-relaxed'>
          <p>
            Cơ sở dữ liệu chuỗi thời gian được tối ưu hóa cho việc nạp dữ liệu
            sức khỏe tần số cao và truy vấn.
          </p>
          <p className='font-medium text-[#005088]'>
            Xử lý 100.000+ điểm dữ liệu mỗi giây với nén hiệu quả và tổng hợp
            liên tục.
          </p>
        </div>
      </div>

      {/* Flutter Mobile App */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-10 h-10 bg-[#00A6B2]/10 rounded-lg flex items-center justify-center'>
            <Smartphone className='w-6 h-6 text-[#00A6B2]' />
          </div>
          <h3 className='text-xl font-semibold text-[#005088]'>
            Ứng Dụng Di Động Flutter
          </h3>
        </div>
        <div className='text-gray-700 space-y-2 text-sm leading-relaxed'>
          <p>
            Ứng dụng di động đa nền tảng cung cấp bảng điều khiển sức khỏe theo
            thời gian thực và các tính năng giám sát gia đình cho cả Android và
            iOS.
          </p>
        </div>
      </div>

      {/* Core Features */}
      <div>
        <h3 className='text-xl font-semibold text-[#005088] mb-4'>
          Các Tính Năng Chính
        </h3>
        <div className='space-y-4'>
          {/* Heart Rate Tracking */}
          <div className='bg-gradient-to-br from-red-50 to-white border border-red-200 rounded-xl p-5 shadow-sm'>
            <div className='flex items-center gap-3 mb-3'>
              <Heart className='w-6 h-6 text-red-500' />
              <h4 className='text-lg font-semibold text-[#005088]'>
                Theo Dõi Nhịp Tim
              </h4>
            </div>
            <p className='text-sm text-gray-700 mb-3'>
              Giám sát theo thời gian thực với phát hiện bất thường và phân tích
              xu hướng
            </p>
            <HeartRateChart />
          </div>

          {/* SpO2 Tracking */}
          <div className='bg-gradient-to-br from-blue-50 to-white border border-blue-200 rounded-xl p-5 shadow-sm'>
            <div className='flex items-center gap-3 mb-3'>
              <Droplet className='w-6 h-6 text-blue-500' />
              <h4 className='text-lg font-semibold text-[#005088]'>
                Theo Dõi SpO2
              </h4>
            </div>
            <p className='text-sm text-gray-700 mb-3'>
              Giám sát độ bão hòa oxy trong máu với trực quan hóa y tế
            </p>
            <SpO2Gauge />
          </div>

          {/* Family Sharing */}
          <div className='bg-gradient-to-br from-green-50 to-white border border-green-200 rounded-xl p-5 shadow-sm'>
            <div className='flex items-center gap-3 mb-3'>
              <Users className='w-6 h-6 text-green-500' />
              <h4 className='text-lg font-semibold text-[#005088]'>
                Chia Sẻ Gia Đình
              </h4>
            </div>
            <p className='text-sm text-gray-700 mb-2'>
              Giám sát nhiều người dùng với quyền truy cập dựa trên vai trò và
              cảnh báo sức khỏe được chia sẻ
            </p>
            <div className='flex items-center justify-center gap-2 mt-3'>
              <div className='w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-medium'>
                P
              </div>
              <div className='w-0.5 h-6 bg-green-300'></div>
              <div className='w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white text-xs'>
                C1
              </div>
              <div className='w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white text-xs'>
                C2
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <TechStack />
    </div>
  );
}
