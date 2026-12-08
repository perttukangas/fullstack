"use client";

import { useActionState } from "react";
import { registerUser } from "../actions/users";

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, {
    error: "",
    values: { username: "", name: "" },
  });

  return (
    <div>
      <h2>Register</h2>
      {state.error && (
        <p
          role="alert"
          data-testid={
            state.error.startsWith("Username")
              ? "username-error"
              : state.error === "Passwords do not match"
                ? "passwordConfirm-error"
                : undefined
          }
        >
          {state.error}
        </p>
      )}
      <form action={formAction}>
        <div>
          <label>
            Username
            <input
              type="text"
              name="username"
              defaultValue={state.values.username}
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <div>
          <label>
            Name
            <input
              type="text"
              name="name"
              defaultValue={state.values.name}
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <div>
          <label>
            Password
            <input
              type="password"
              name="password"
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <div>
          <label>
            Confirm Password
            <input
              type="password"
              name="passwordConfirm"
              className="border border-gray-400 bg-white text-gray-900"
            />
          </label>
        </div>
        <button
          type="submit"
          data-testid="register-button"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}
