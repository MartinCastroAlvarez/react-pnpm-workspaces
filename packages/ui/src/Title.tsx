import React from 'react';

export interface TitleProps {
    children: React.ReactNode;
}

export const Title = ({ children }: TitleProps) => {
    return <h1>{children}</h1>;
};
