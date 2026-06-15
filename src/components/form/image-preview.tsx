"use client";

import React, { FC, useEffect, useState } from "react";
import Field from "./field";

import Image from "next/image";

const ImagePreview: FC = () => {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isValid, setIsValid] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const imageInput = document.getElementById("image_url") as HTMLInputElement;

    const handleInput = () => {
      const url = imageInput.value;
      setImageUrl(url);
      setIsLoading(true);

      if (url) {
        const testImg = new globalThis.Image();

        testImg.onload = () => {
          setIsValid(true);
          setIsLoading(false);
        };
        testImg.onerror = () => {
          setIsValid(false);
          setIsLoading(false);
        };
        testImg.src = url;
      } else {
        setIsValid(false);
        setIsLoading(false);
      }
    };

    handleInput();
    if (imageInput) {
      imageInput.addEventListener("input", handleInput);
    }

    return () => {
      if (imageInput) {
        imageInput.removeEventListener("input", handleInput);
      }
    };
  }, []);

  return (
    <Field label="Resim Önizleme" htmlFor="">
      <div className="relative h-48 w-full bg-gray-100 rounded-md overflow-hidden">
        {isLoading ? (
          <div className="grid place-items-center size-full text-gray-400">
            Resim Yükleniyor...
          </div>
        ) : isValid && imageUrl ? (
          <Image
            src={imageUrl}
            alt="Önizleme"
            fill
            unoptimized
            className="object-contain"
          />
        ) : (
          <span className="grid place-items-center size-full text-gray-400">
            {!imageUrl ? "Resim Yok" : "Geçersiz  URL"}
          </span>
        )}
      </div>
    </Field>
  );
};

export default ImagePreview;
