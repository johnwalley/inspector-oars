import React from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "motion/react";
import { Blade } from "react-rowing-blades";

const BladeContainer = styled.ul`
  flex: 1 1 auto;
  list-style: none;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  flex-direction: row;
  display: flex;
  max-width: 90vw;
  padding: 0px;
  margin: 8px 0px 0px 0px;
  position: relative;
`;

const enterTransition = {
  y: { type: "spring", stiffness: 1000, damping: 15 },
  default: { duration: 0.1 },
};

const itemVariants = {
  preEnter: { y: 40, opacity: 0 },
  normal: {
    y: 0,
    opacity: 1,
    filter: "grayscale(0%) blur(0px)",
    scale: 1,
    transition: enterTransition,
  },
  correct: {
    y: 0,
    opacity: 1,
    filter: "grayscale(0%) blur(0px)",
    scale: 1.6,
  },
  wrong: {
    y: 0,
    opacity: 1,
    filter: "grayscale(100%) blur(10px)",
    scale: 1,
  },
  press: { scale: 1.2 },
  exit: { y: -40, opacity: 0 },
};

const StyledItem = styled(motion.li)`
  display: block;
  width: 18vw;
  margin: 10px 10px 0px 0px;
  transform-origin: 50% 50% !important;
  -webkit-tap-highlight-color: rgba(255, 255, 255, 0);

  @media (orientation: portrait) {
    width: 38vw;
    margin: 10px 10px 10px 0px;
  }
`;

const StyledBlade = styled(Blade)`
  cursor: pointer;
`;

const BladesContainer = ({
  items,
  correct = null,
  onClick = () => {},
  animated = false,
}) => (
  <BladeContainer>
    <AnimatePresence initial={false} mode="popLayout">
      {items.map((id, i) => (
        <StyledItem
          key={animated ? Math.floor(Math.random() * 1000000) : i}
          onClick={() => onClick(id)}
          layout
          variants={itemVariants}
          initial="preEnter"
          animate={
            correct === null ? "normal" : correct === id ? "correct" : "wrong"
          }
          whileTap="press"
          exit="exit"
        >
          <StyledBlade club={id} />
        </StyledItem>
      ))}
    </AnimatePresence>
  </BladeContainer>
);

export default BladesContainer;
