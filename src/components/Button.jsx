import React from 'react';
import styled from 'styled-components';

const Button = ({children,...press}) => {
  return (
    <StyledWrapper {...press}>
      <button>
        <span>
            {children}
        </span>
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  button {
   border: none;
   border-radius: 20px;
   background: linear-gradient(32deg,#03a9f4,#f441a5,#ffeb3b,#03a9f4);
   transition: all 1.5s ease;
   font-family: 'Ropa Sans', sans-serif;
   font-weight: bold;
   letter-spacing: 0.05rem;
   padding: 0;
   cursor: pointer;
  }

  button span {
   display: inline-block;
   padding: 15px 35px;
   font-size: 17px;
   border-radius: 20px;
   background: #ffffff10;
   backdrop-filter: blur(20px);
   transition: 0.4s ease-in-out;
   transition-property: color;
   height: 100%;
   width: 100%;
  }

  button span:hover {
   backdrop-filter: blur(0px);
   color: #ffffff;
  }`;

export default Button;
