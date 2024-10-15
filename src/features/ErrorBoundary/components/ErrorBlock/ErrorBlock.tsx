import { FC } from "react";

type ErrorBlockPropsType = {
  error: unknown;
};

export const ErrorBlock: FC<ErrorBlockPropsType> = (props) => {
  const { error } = props;

  return (
    <div>
      <p>An unhandled error occurred:</p>
      <blockquote>
        <code>
          {error instanceof Error
            ? error.message
            : typeof error === "string"
            ? error
            : JSON.stringify(error)}
        </code>
      </blockquote>
    </div>
  );
};
