import { Brain, FileText, TrendingUp } from 'lucide-react';
import ConfusionMatrix from './ConfusionMatrix';
import ScatterPlot from './ScatterPlot';

export default function Column3() {
  return (
    <div className='space-y-6'>
      {/* Section Title */}
      <div className='border-l-4 border-[#00A6B2] pl-4'>
        <h2 className='text-3xl font-bold text-[#005088]'>
          Phân Tích AI & Kết Quả
        </h2>
      </div>

      {/* Stress Detection Model */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-10 h-10 bg-[#00A6B2]/10 rounded-lg flex items-center justify-center'>
            <Brain className='w-6 h-6 text-[#00A6B2]' />
          </div>
          <h3 className='text-xl font-semibold text-[#005088]'>
            Mô Hình Phát Hiện Căng Thẳng
          </h3>
        </div>
        <div className='text-gray-700 space-y-3 text-sm leading-relaxed mb-4'>
          <p>
            Bộ phân loại học máy được đào tạo trên biến thiên nhịp tim, SpO2 và
            dữ liệu hoạt động để phát hiện mức độ căng thẳng theo thời gian
            thực.
          </p>
          <p>
            <span className='font-medium text-[#005088]'>Mô Hình:</span> Bộ phân
            loại Random Forest có công nghệ kỹ thuật trên các chỉ số sức khỏe
            chuỗi thời gian.
          </p>
        </div>

        {/* Confusion Matrix */}
        <div className='bg-gray-50 rounded-lg p-4'>
          <div className='text-center mb-3'>
            <div className='text-xs text-gray-600 mb-1'>
              Hiệu Suất Phân Loại
            </div>
            <div className='text-3xl font-bold text-[#00A6B2]'>93.8%</div>
            <div className='text-xs text-gray-600'>Độ Chính Xác</div>
          </div>
          <ConfusionMatrix />
          <div className='text-xs text-gray-500 text-center mt-2'>
            Ma trận nhầm lẫn cho thấy mức độ căng thẳng thực so với dự đoán
          </div>
        </div>
      </div>

      {/* Prescription Digitization */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-10 h-10 bg-[#00A6B2]/10 rounded-lg flex items-center justify-center'>
            <FileText className='w-6 h-6 text-[#00A6B2]' />
          </div>
          <h3 className='text-xl font-semibold text-[#005088]'>
            Chứng Chỉ Số Hóa
          </h3>
        </div>
        <div className='text-gray-700 space-y-2 text-sm leading-relaxed'>
          <p>
            <span className='font-medium text-[#005088]'>
              Tích Hợp PaddleOCR:
            </span>{' '}
            Đường ống nhận dạng ký tự quang học để quét và số hóa các chứng chỉ
            y tế viết tay và in sẵn.
          </p>
          <p>
            <span className='font-medium text-[#005088]'>
              Quy Trình Làm Việc:
            </span>
          </p>
          <ol className='list-decimal list-inside space-y-1 ml-2'>
            <li>Chụp ảnh và xử lý trước</li>
            <li>Phát hiện và trích xuất văn bản</li>
            <li>Nhận dạng thực thể y tế</li>
            <li>Lưu trữ dữ liệu có cấu trúc</li>
          </ol>
          <div className='bg-[#00A6B2]/5 border border-[#00A6B2]/20 rounded-lg p-3 mt-3'>
            <p className='text-xs font-medium text-[#005088]'>
              Cho phép hồ sơ y tế kỹ thuật số và các lời nhắc tái nạp tự động
              cho bệnh nhân cao tuổi
            </p>
          </div>
        </div>
      </div>

      {/* Health Score Prediction */}
      <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
        <div className='flex items-center gap-3 mb-4'>
          <div className='w-10 h-10 bg-[#00A6B2]/10 rounded-lg flex items-center justify-center'>
            <TrendingUp className='w-6 h-6 text-[#00A6B2]' />
          </div>
          <h3 className='text-xl font-semibold text-[#005088]'>
            Dự Đoán Chỉ Số Sức Khỏe
          </h3>
        </div>
        <div className='text-gray-700 space-y-3 text-sm leading-relaxed mb-4'>
          <p>
            <span className='font-medium text-[#005088]'>
              Mô Hình Hồi Quy XGBoost:
            </span>{' '}
            Dự đoán chỉ số sức khỏe tổng thể dựa trên các chỉ số sống tổng hợp,
            mô hình hoạt động và dữ liệu lịch sử.
          </p>
          <p>
            Mô hình tìm hiểu mối tương quan giữa các yếu tố lối sống và kết quả
            sức khỏe để cung cấp các khuyến nghị sức khỏe được cá nhân hóa.
          </p>
        </div>

        {/* Scatter Plot */}
        <div className='bg-gray-50 rounded-lg p-4'>
          <div className='text-center mb-3'>
            <div className='text-xs text-gray-600 mb-1'>Hiệu Suất Mô Hình</div>
            <div className='text-3xl font-bold text-[#00A6B2]'>R² = 0.92</div>
            <div className='text-xs text-gray-600'>Hệ Số Xác Định</div>
          </div>
          <ScatterPlot />
          <div className='text-xs text-gray-500 text-center mt-2'>
            Điểm số sức khỏe dự đoán so với thực tế với đường xu hướng hồi quy
          </div>
        </div>
      </div>
    </div>
  );
}
