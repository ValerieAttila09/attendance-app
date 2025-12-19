import QRCode from "react-qr-code";

export default function Page() {
  const value: string = "https://github.com/ValerieAttila09";
  
  return (
    <div className="">
      <QRCode
        value={value}
        size={350}
        bgColor="#ffffff"
        fgColor="#000000"
        level="H"
      />
    </div>
  );
}