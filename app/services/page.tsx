export default function ServicesPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-blue-600">Our Expertise</h2>
      <ul className="space-y-4">
        <li className="p-4 border-l-4 border-blue-600 bg-white shadow-sm">
          <strong>Custom Web Apps:</strong> Building with Next.js 15.
        </li>
        <li className="p-4 border-l-4 border-blue-600 bg-white shadow-sm">
          <strong>Data Analysis:</strong> Making sense of your company data.
        </li>
        <li className="p-4 border-l-4 border-blue-600 bg-white shadow-sm">
          <strong>UI/UX Design:</strong> Professional looks like Udemy.
        </li>
      </ul>
    </div>
  );
}
