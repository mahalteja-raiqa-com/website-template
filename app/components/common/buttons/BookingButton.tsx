"use client"

// Note: @calcom/embed-react was removed. This component is disabled.
// To re-enable, install @calcom/embed-react and uncomment the code below.
import {ReactNode} from "react";
import {PrimaryButton, RectangleButton, SecondaryButton} from "@/app/components/common/buttons/index";
import TertiaryButton from "@/app/components/common/buttons/TertiaryButton";

interface Props {
    children?: ReactNode;
    buttonType?: string;
    className?: string;
}

export const BookingButton = ({children, buttonType, className}: Props) => {
    // Cal.com integration disabled - component renders as regular button
    // To enable Cal.com booking, install @calcom/embed-react package
    
    // Remove Cal.com data attributes since package is not available
    const buttonProps: any = {
        className
    };
    
    // Render buttons without Cal.com integration
    switch (buttonType) {
        case "primary":
            return <PrimaryButton {...buttonProps}>{children}</PrimaryButton>;
        case "secondary":
            return <SecondaryButton {...buttonProps}>{children}</SecondaryButton>;
        case "rectangle":
            return <RectangleButton {...buttonProps}>{children}</RectangleButton>;
        case "tertiary":
            return <TertiaryButton {...buttonProps}>{children}</TertiaryButton>;
        default:
            return <PrimaryButton {...buttonProps}>{children}</PrimaryButton>;
    }


};

export default BookingButton;