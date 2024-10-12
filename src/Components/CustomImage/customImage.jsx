import React from "react";
import { useState, useEffect } from "react";
import { Blurhash } from "react-blurhash";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

const CustomImage = ({ src, className, hash }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

 

  useEffect(() => {
    let img = new Image();
    img.onload = () => {
      setImageLoaded(true);
    };
    img.src = src;
  }, [src]);

  return (
    <>
      <div
        style={{ display: imageLoaded ? "none" : "inline" }}
        className={twMerge(className)}
      >
        <Blurhash
          hash={hash}
          width="100%"
          height="100%"
          resolutionX={32}
          resolutionY={32}
          punch={1}
        />
      </div>

      <motion.img
        style={{ display: !imageLoaded ? "none" : "inline" }}
        className={twMerge(className)}
        initial={{ opacity: 0 }}
        animate={{ opacity: imageLoaded ? 1 : 0 }}
        transition={{ opacity: { delay: 0.5, duration: 0.4 } }}
        src={src}
        loading="lazy"
        alt=""
      />
    </>
  );
};

export default CustomImage;
