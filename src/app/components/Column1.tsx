import { Users, Activity, Bell, Watch } from 'lucide-react';
import ArchitectureDiagram from './ArchitectureDiagram';

export default function Column1() {
  return (
    <div className='space-y-6'>
      {/* Section Title */}
      <div className='border-l-4 border-[#00A6B2] pl-4'>
        <h2 className='text-3xl font-bold text-[#005088]'>
          Giới Thiệu & Tính Cần Thiết
        </h2>
      </div>

      {/* Aging Population Card */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-10 h-10 bg-[#00A6B2]/10 rounded-lg flex items-center justify-center'>
            <Users className='w-6 h-6 text-[#00A6B2]' />
          </div>
          <h3 className='text-xl font-semibold text-[#005088]'>
            Dân Số Già Hóa
          </h3>
        </div>
        <div className='text-gray-700 space-y-2 text-sm leading-relaxed'>
          <p>
            Sự thay đổi nhân khẩu học toàn cầu cho thấy dân số già hóa nhanh
            chóng, với người cao tuổi (65 tuổi trở lên) dự kiến sẽ đạt 1.5 tỷ
            vào năm 2050.
          </p>
          <p>
            Nhóm dân số này cần giám sát chăm sóc sức khỏe liên tục để phát hiện
            sớm các dấu hiệu cảnh báo của các bệnh mãn tính như bệnh tim mạch,
            tiểu đường và bệnh hô hấp.
          </p>
          <p className='font-medium text-[#005088]'>
            Phát hiện sớm và can thiệp kịp thời có thể giảm tỷ lệ nhập viện tối
            đa 40%.
          </p>
        </div>
      </div>

      {/* Real-time Health Monitoring Card */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-10 h-10 bg-[#00A6B2]/10 rounded-lg flex items-center justify-center'>
            <Activity className='w-6 h-6 text-[#00A6B2]' />
          </div>
          <h3 className='text-xl font-semibold text-[#005088]'>
            Giám Sát Sức Khỏe Theo Thời Gian Thực
          </h3>
        </div>
        <div className='space-y-3'>
          <div className='flex items-start gap-3'>
            <Watch className='w-5 h-5 text-[#00A6B2] mt-0.5 flex-shrink-0' />
            <div className='text-sm text-gray-700'>
              <span className='font-medium'>Thiết Bị Đeo:</span> Theo dõi liên
              tục nhịp tim, SpO2, huyết áp và mức độ hoạt động
            </div>
          </div>
          <div className='flex items-start gap-3'>
            <Activity className='w-5 h-5 text-[#00A6B2] mt-0.5 flex-shrink-0' />
            <div className='text-sm text-gray-700'>
              <span className='font-medium'>Theo Dõi Sống Liên Tục:</span>{' '}
              Truyền phát dữ liệu theo thời gian thực với độ trễ dưới một giây
              cho các chỉ số sức khỏe quan trọng
            </div>
          </div>
          <div className='flex items-start gap-3'>
            <Bell className='w-5 h-5 text-[#00A6B2] mt-0.5 flex-shrink-0' />
            <div className='text-sm text-gray-700'>
              <span className='font-medium'>Cảnh Báo Khẩn Cấp:</span> Cảnh báo
              tự động cho các thành viên gia đình và nhà cung cấp dịch vụ chăm
              sóc sức khỏe khi phát hiện sự bất thường
            </div>
          </div>
          <div className='flex items-start gap-3'>
            <Users className='w-5 h-5 text-[#00A6B2] mt-0.5 flex-shrink-0' />
            <div className='text-sm text-gray-700'>
              <span className='font-medium'>Chăm Sóc Tập Trung Gia Đình:</span>{' '}
              Cho phép giám sát từ xa và chăm sóc phối hợp trên toàn mạng lưới
              gia đình
            </div>
          </div>
        </div>
      </div>

      {/* System Architecture */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <h3 className='text-xl font-semibold text-[#005088] mb-4'>
          Kiến Trúc Hệ Thống
        </h3>
        <ArchitectureDiagram />
      </div>
    </div>
  );
}
