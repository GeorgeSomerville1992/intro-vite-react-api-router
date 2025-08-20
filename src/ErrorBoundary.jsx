import { Component } from 'react';
import { Link } from '@tanstack/react-router';

class ErrorBoundary extends Component {
  state = {
    hasError: false,
    error: null,
  };

  constructor(props) {
    super(props);
    // Taks props and pass to Component -
    // setting 'this.props' to the component instance

    // arrow functions diffwerent context - of this 
    // where its written - not where its called. 
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
    // send to TrackJS/Sentry/LogRocket
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <div>
          <h2>Something went wrong.</h2>
          <p>{this.state.error?.message}</p>
          <p>
            <Link to="/">Go back to the homepage</Link>
          </p>
        </div>
      );
    }

    // Render children if no error - pss through
    return this.props.children;
  }
}

export default ErrorBoundary;