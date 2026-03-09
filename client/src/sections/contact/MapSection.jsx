const MapSection = () => {
  return (
    <div className="w-full">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3531.5873872662405!2d85.34501067492388!3d27.73002322449194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sKathmandu%20Technical%20School!5e0!3m2!1sen!2snp!4v1748862825905!5m2!1sen!2snp"
        // width="900"
        className="w-full"
        height="450"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default MapSection;
