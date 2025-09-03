import React from 'react'

interface ButtonProps {
  text: string;
  onClickAction?: () => void;
  fullWidth?: boolean;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({ 
  text, 
  onClickAction, 
  fullWidth = true, 
  variant = 'primary',
  disabled = false,
  type = 'button'
}: ButtonProps) {
  const baseClasses = "py-3 px-6 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantClasses = {
    primary: "bg-dark-purple text-white hover:bg-dark-purple-hover focus:ring-dark-purple",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400"
  };
  
  const widthClass = fullWidth ? "w-full" : "";
  const disabledClass = disabled ? "opacity-50 cursor-not-allowed" : "";
  
  return (
    <button
      onClick={disabled ? undefined : onClickAction}
      type={type}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${widthClass} ${disabledClass}`}
    >
      {text}
    </button>
  )
}
