type EmergencyButtonProps = {
  label: string;
  color: string;
  phoneNumber: string;
};

export default function EmergencyButton({
  label,
  color,
  phoneNumber,
}: EmergencyButtonProps) {
  return (
    <a
      href={`tel:${phoneNumber}`}
        style={{
          width: "100%",
          padding: "16px",
          backgroundColor: color,
          color: "white",
          border: "none",
          borderRadius: "8px",
          marginTop: "12px",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {label}
    </a>
  );
}