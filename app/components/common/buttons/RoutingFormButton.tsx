"use client"

// Note: @calcom/embed-react was removed. This component is disabled.
// To re-enable, install @calcom/embed-react and uncomment the code below.
import {ReactNode} from "react";
import {PrimaryButton, RectangleButton, SecondaryButton} from "@/app/components/common/buttons/index";
import TertiaryButton from "@/app/components/common/buttons/TertiaryButton";
import {usePathname} from "next/navigation";
import {Body2} from "@/app/components/common/typography";

interface Props {
    children?: ReactNode;
    buttonType?: string;
    namespace: string;
    formId: string;
}

export const RoutingFormButton = ({children, buttonType, namespace, formId}: Props) => {
    // Cal.com integration disabled - component renders as regular button
    // To enable Cal.com routing forms, install @calcom/embed-react package
    
    // Remove Cal.com data attributes since package is not available
    const buttonProps: any = {};
    
    switch (buttonType) {
        case "primary":
            return <PrimaryButton {...buttonProps}>{children}</PrimaryButton>;
        case "link":
            return <Body2 className="text-blue-700 font-bold hover:underline cursor-pointer">{children}</Body2>;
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

export default RoutingFormButton;