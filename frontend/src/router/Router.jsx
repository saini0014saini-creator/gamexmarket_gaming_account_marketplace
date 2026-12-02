import React, { createContext, useContext, useState, useEffect } from 'react';

const RouterContext = createContext(null);
const RouteParamsContext = createContext({});

export const BrowserRouter = ({ children }) => {
  const getInitialPath = () => {
    if (typeof window === 'undefined') return '/';
    if (window.location.hash && window.location.hash.startsWith('#/')) {
      return window.location.hash.slice(1);
    }
    return window.location.pathname || '/';
  };

  const [currentPath, setCurrentPath] = useState(getInitialPath);
  const [routeState, setRouteState] = useState(null);

  useEffect(() => {
    const handlePopState = (event) => {
      let path = window.location.pathname;
      if (window.location.hash && window.location.hash.startsWith('#/')) {
        path = window.location.hash.slice(1);
      }
      setCurrentPath(path || '/');
      setRouteState(event.state || null);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to, state = null) => {
    let cleanPath = to;
    if (!cleanPath.startsWith('/')) {
      cleanPath = '/' + cleanPath;
    }

    if (cleanPath === '/home') cleanPath = '/';

    if (window.location.hash && window.location.hash.startsWith('#/')) {
      window.location.hash = '#' + cleanPath;
    } else {
      window.history.pushState(state, '', cleanPath);
    }

    setCurrentPath(cleanPath);
    setRouteState(state);
    if (typeof window !== 'undefined' && window.scrollTo) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <RouterContext.Provider value={{ currentPath, setCurrentPath, navigate, routeState }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useNavigate = () => {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useNavigate must be used within a BrowserRouter');
  return ctx.navigate;
};

export const useLocation = () => {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useLocation must be used within a BrowserRouter');
  return { pathname: ctx.currentPath, state: ctx.routeState };
};

export const useParams = () => {
  return useContext(RouteParamsContext) || {};
};

export const Link = ({ to, children, className = '', style = {}, onClick, ...rest }) => {
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) onClick(e);
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={className} style={{ textDecoration: 'none', ...style }} {...rest}>
      {children}
    </a>
  );
};

export const NavLink = ({ to, children, className = '', activeClassName = 'active', style = {}, ...rest }) => {
  const { currentPath, navigate } = useContext(RouterContext);
  const isActive = currentPath === to || (to !== '/' && currentPath.startsWith(to));

  const handleClick = (e) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <a
      href={to}
      onClick={handleClick}
      className={`${className} ${isActive ? activeClassName : ''}`.trim()}
      style={{ textDecoration: 'none', ...style }}
      {...rest}
    >
      {children}
    </a>
  );
};

export const Routes = ({ children }) => {
  const { currentPath } = useContext(RouterContext);

  let matchedElement = null;
  let matchedParams = {};

  React.Children.forEach(children, child => {
    if (!React.isValidElement(child)) return;
    if (matchedElement) return;

    const { path, element } = child.props;
    if (!path) return;

    // Direct match
    if (path === currentPath) {
      matchedElement = element;
      return;
    }

    // Dynamic param match (e.g. /account/:id)
    if (path.includes(':')) {
      const pathParts = path.split('/').filter(Boolean);
      const currentParts = currentPath.split('/').filter(Boolean);

      if (pathParts.length === currentParts.length) {
        let match = true;
        const params = {};

        for (let i = 0; i < pathParts.length; i++) {
          if (pathParts[i].startsWith(':')) {
            const paramKey = pathParts[i].substring(1);
            params[paramKey] = currentParts[i];
          } else if (pathParts[i] !== currentParts[i]) {
            match = false;
            break;
          }
        }

        if (match) {
          matchedParams = params;
          matchedElement = element;
          return;
        }
      }
    }

    // Wildcard fallback
    if (path === '*') {
      matchedElement = element;
    }
  });

  if (!matchedElement) return null;

  return (
    <RouteParamsContext.Provider value={matchedParams}>
      {matchedElement}
    </RouteParamsContext.Provider>
  );
};

export const Route = ({ element }) => {
  return element;
};
