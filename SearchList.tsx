"use client";
import { useState } from "react";
import FlatCard from "@/components/FlatCard";
import { Listing } from "@/lib/listings";

type Props = {
  listings: Listing[];
};

export default function SearchList({ listings }: Props) {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const visible = listings.filter((listing) =>
    listing.area.toLowerCase().includes(normalizedQuery)
  );

  return (
    <div>
      <input
        className="search"
        placeholder="Search by area"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {visible.length === 0 ? (
        <p className="empty">No flats found</p>
      ) : (
        <div className="grid">
          {visible.map((l) => (
            <FlatCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
