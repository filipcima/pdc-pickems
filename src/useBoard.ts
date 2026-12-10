import { useCallback, useEffect, useState } from "react";
import {
  deleteSlip,
  deleteTeam,
  emptyResults,
  fetchBoard,
  saveResults,
  saveSlip,
  saveTeam,
  subscribeBoard,
} from "./lib/db";
import type { FantasyTeam, Results, Slip } from "./types";

export function useBoard() {
  const [slips, setSlips] = useState<Slip[]>([]);
  const [teams, setTeams] = useState<FantasyTeam[]>([]);
  const [results, setResults] = useState<Results>(emptyResults());
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fantasyError, setFantasyError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      const board = await fetchBoard();
      setSlips(board.slips);
      setTeams(board.teams);
      setFantasyError(board.fantasyError);
      setResults(board.results);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Tabule neodpovídá.");
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    void reload();
    let timer = 0;
    const kick = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        void reload();
      }, 250);
    };
    const stop = subscribeBoard(kick);
    const poll = window.setInterval(() => {
      if (document.visibilityState === "visible") void reload();
    }, 20000);
    return () => {
      stop();
      window.clearTimeout(timer);
      window.clearInterval(poll);
    };
  }, [reload]);

  const submit = useCallback(async (slip: Slip) => {
    const saved = await saveSlip(slip);
    setSlips((current) =>
      [...current.filter((item) => item.token !== saved.token), saved].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt),
      ),
    );
    return saved;
  }, []);

  const remove = useCallback(async (token: string) => {
    await deleteSlip(token);
    setSlips((current) => current.filter((item) => item.token !== token));
  }, []);

  const submitTeam = useCallback(async (team: FantasyTeam) => {
    const saved = await saveTeam(team);
    setTeams((current) =>
      [...current.filter((item) => item.token !== saved.token), saved].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt),
      ),
    );
    return saved;
  }, []);

  const removeTeam = useCallback(async (token: string) => {
    await deleteTeam(token);
    setTeams((current) => current.filter((item) => item.token !== token));
  }, []);

  const publishResults = useCallback(async (next: Results, baseline: Results) => {
    const saved = await saveResults(next, baseline);
    setResults(saved);
    return saved;
  }, []);

  return {
    slips,
    teams,
    results,
    ready,
    error,
    fantasyError,
    reload,
    submit,
    remove,
    submitTeam,
    removeTeam,
    publishResults,
  };
}
