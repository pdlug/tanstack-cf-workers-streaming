import {
  createStartHandler,
  defaultStreamHandler,
} from "@tanstack/react-start/server";

const startHandler = createStartHandler(defaultStreamHandler);

export default {
  fetch(
    request: Readonly<Request>,
    env: Readonly<Env>,
    executionContext: Readonly<ExecutionContext>,
  ) {
    return startHandler(request, {
      context: {
        env,
        executionCtx: executionContext,
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);
  },
};
