import {
  Server,
  Zap,
  Database,
  Smartphone,
  FileText,
  Hexagon,
} from 'lucide-react';

export default function TechStack() {
  const technologies = [
    { name: 'Golang', icon: Server, color: 'text-cyan-600' },
    { name: 'Kafka', icon: Zap, color: 'text-black' },
    { name: 'TimescaleDB', icon: Database, color: 'text-orange-500' },
    { name: 'PostgreSQL', icon: Database, color: 'text-blue-600' },
    { name: 'Flutter', icon: Smartphone, color: 'text-blue-400' },
    { name: 'PaddleOCR', icon: FileText, color: 'text-red-500' },
  ];

  return (
    <div className='bg-white border border-gray-200 rounded-xl p-6 shadow-sm'>
      <h3 className='text-xl font-semibold text-[#005088] mb-4'>
        Ngăn Xếp Công Nghệ
      </h3>
      <div className='grid grid-cols-3 gap-4'>
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className='flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200'
          >
            <tech.icon className={`w-8 h-8 ${tech.color}`} />
            <div className='text-xs font-medium text-gray-700 text-center'>
              {tech.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
