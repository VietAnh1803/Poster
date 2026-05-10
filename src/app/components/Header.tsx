export default function Header() {
  return (
    <div className='bg-gradient-to-r from-[#005088] to-[#00A6B2] text-white p-10'>
      <div className='flex items-start justify-between mb-6'>
        {/* University Logo */}
        <div className='flex items-center gap-3'>
          <img
            src='/HCMUT_official_logo.png'
            alt='HCMUT Logo'
            className='w-16 h-16 object-contain rounded-lg'
          />
          <div className='text-sm opacity-90'>
            <div>Trường Đại học Bách khoa - ĐHQG TP.HCM</div>
          </div>
        </div>

        {/* Metadata */}
        <div className='text-right text-sm space-y-1 opacity-95'>
          <div>
            <span className='font-medium'>Sinh Viên Thực Hiện:</span>
          </div>
          <div>Nguyễn Việt Anh - 2210116</div>
          <div>Bùi Thanh Bách - 2210178</div>
          <div>Trần Chính Bách - 2210187</div>
          <div className='pt-2 border-t border-white/20'>
            <span className='font-medium'>Hướng Dẫn:</span> Lê Thị Bảo Thu
          </div>
          <div>
            <span className='font-medium'>Ngày:</span> 11/5/2026
          </div>
        </div>
      </div>

      {/* Main Title */}
      <div className='text-center'>
        <h1 className='text-5xl font-bold mb-3 tracking-tight'>
          HealthMate: Hệ Thống Hỗ Trợ Theo Dõi Sức Khỏe Cá Nhân Và Gia Đình
        </h1>
        <p className='text-lg opacity-90'>
          Nền Tảng Chăm Sóc Sức Khỏe Có Thể Mở Rộng, Hoạt Động Theo Thời Gian
          Thực Để Giám Sát Sống Liên Tục và Phân Tích Sức Khỏe Do AI Điều Khiển
        </p>
      </div>
    </div>
  );
}
