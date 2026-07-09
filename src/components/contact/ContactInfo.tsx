import { Mail, MapPin, Briefcase } from "lucide-react";

export default function ContactInfo() {
  const items = [
    {
      icon: Mail,
      title: "Email",
      value: "alpaccaa21@gmail.com",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Tangerang, Indonesia",
    },
    {
      icon: Briefcase,
      title: "Availability",
      value: "Open to Work",
    },
  ];

  return (
    <div className="space-y-6">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="
              flex
              items-center
              gap-5
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-6
              backdrop-blur-xl
            "
          >
            <div
              className="
                rounded-2xl
                bg-cyan-500/10
                p-4
              "
            >
              <Icon
                size={24}
                className="text-cyan-400"
              />
            </div>

            <div>
              <p className="text-white/50">
                {item.title}
              </p>

              <p className="mt-1 font-medium">
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}