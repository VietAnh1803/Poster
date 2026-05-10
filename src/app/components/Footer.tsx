import { Shield, TrendingUp, Cloud } from 'lucide-react';

export default function Footer() {
  return (
    <div className='bg-gradient-to-r from-[#005088] to-[#00A6B2] text-white px-12 py-8'>
      <div className='space-y-4'>
        {/* Mission Statement */}
        <div className='flex items-center gap-3'>
          <div className='w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm'>
            <Shield className='w-5 h-5' />
          </div>
          <div>
            <div className='text-sm font-semibold'>
              Bảo Mật & Quyền Riêng Tư
            </div>
            <div className='text-xs opacity-90'>
              Mã hóa end-to-end, lưu trữ dữ liệu tuân thủ HIPAA
            </div>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <div className='w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm'>
            <TrendingUp className='w-5 h-5' />
          </div>
          <div>
            <div className='text-sm font-semibold'>Khả Năng Mở Rộng</div>
            <div className='text-xs opacity-90'>
              Xử lý 10.000+ người dùng đồng thời với mở rộng theo chiều ngang
            </div>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <div className='w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm'>
            <Cloud className='w-5 h-5' />
          </div>
          <div>
            <div className='text-sm font-semibold'>Kiến Trúc Gốc Đám Mây</div>
            <div className='text-xs opacity-90'>
              Các vi dịch vụ được đóng gói với điều phối Kubernetes
            </div>
          </div>
        </div>

        <div className='text-xs opacity-80 italic pt-2 border-t border-white/20'>
          "Trao quyền cho gia đình những hiểu biết sức khỏe theo thời gian thực
          và chăm sóc phòng ngừa do AI điều khiển cho một tương lai lành mạnh
          hơn"
        </div>
      </div>
    </div>
  );
}
