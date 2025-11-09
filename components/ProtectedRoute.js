import { useEffect } from "react";
import { useRouter } from "next/router";
import { useNFTMarketplace } from "../context/NFTMarketplaceContext";
import { useAuth } from "../context/AuthContext";
import { Loader } from "./index";

export default function ProtectedRoute({ children }) {
  const { currentAccount } = useNFTMarketplace();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!currentAccount && !isAuthenticated && typeof window !== "undefined") {
      router.push("/login");
    }
  }, [currentAccount, isAuthenticated, router]);

  if (!currentAccount && !isAuthenticated) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return children;
}
