"use server";

import { refresh, revalidatePath } from "next/cache";
import { z } from "zod";
import type { Player } from "@/entities/player";
import {
  playerSchema,
  updatePlayerSchema,
  parseSubPositions,
} from "../model/playerValidation";
import { ensureCurrentTeamId, requireCurrentTeamId } from "@/entities/team";
import { createClient } from "@/shared/api/supabase/server";

export type PlayerFormState =
  | { success: true; player: Player; errors?: never; message?: string }
  | {
      player?: never;
      errors?: {
        mainPosition?: string[];
        name?: string[];
        playerNumber?: string[];
        subPositions?: string[];
      };
      message?: string;
      success?: false;
    };

export type PlayerFormAction = (
  state: PlayerFormState,
  formData: FormData,
) => Promise<PlayerFormState>;

export type DeletePlayerState = {
  message?: string;
  success?: boolean;
};

export async function createPlayer(
  _state: PlayerFormState,
  formData: FormData,
): Promise<PlayerFormState> {
  const rawMainPosition = String(formData.get("mainPosition") ?? "");
  const validatedFields = playerSchema.safeParse({
    name: formData.get("name"),
    playerNumber: formData.get("playerNumber") ?? "",
    mainPosition: rawMainPosition,
    subPositions: parseSubPositions(formData, rawMainPosition),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const teamId = await ensureCurrentTeamId();
  const { data: latestPlayer, error: latestError } = await supabase
    .from("players")
    .select("priority_rank")
    .eq("team_id", teamId)
    .eq("is_deleted", false)
    .order("priority_rank", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (latestError) {
    return { message: "우선순위를 계산하지 못했습니다." };
  }

  const priorityRank =
    typeof latestPlayer?.priority_rank === "number"
      ? latestPlayer.priority_rank + 1
      : 1;
  const { data: createdPlayer, error } = await supabase
    .from("players")
    .insert({
      team_id: teamId,
      name: validatedFields.data.name,
      player_number: validatedFields.data.playerNumber,
      main_position: validatedFields.data.mainPosition,
      sub_positions: validatedFields.data.subPositions,
      priority_rank: priorityRank,
    })
    .select("id, created_at")
    .single();

  if (error || !createdPlayer) {
    return { message: "선수를 추가하지 못했습니다." };
  }

  revalidatePath("/players");
  revalidatePath("/players/priority");
  refresh();

  return {
    message: "선수를 추가했습니다.",
    success: true,
    player: {
      id: createdPlayer.id,
      teamId,
      name: validatedFields.data.name,
      playerNumber: validatedFields.data.playerNumber,
      mainPosition: validatedFields.data.mainPosition,
      subPositions: validatedFields.data.subPositions,
      priorityRank,
      isDeleted: false,
      createdAt: createdPlayer.created_at,
    },
  };
}

export async function updatePlayer(
  _state: PlayerFormState,
  formData: FormData,
): Promise<PlayerFormState> {
  const rawMainPosition = String(formData.get("mainPosition") ?? "");
  const validatedFields = updatePlayerSchema.safeParse({
    id: formData.get("id"),
    name: formData.get("name"),
    playerNumber: formData.get("playerNumber") ?? "",
    mainPosition: rawMainPosition,
    subPositions: parseSubPositions(formData, rawMainPosition),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const supabase = await createClient();
  const teamId = await requireCurrentTeamId();
  const { id, mainPosition, name, playerNumber, subPositions } =
    validatedFields.data;

  const { data: updatedPlayer, error } = await supabase
    .from("players")
    .update({
      name,
      player_number: playerNumber,
      main_position: mainPosition,
      sub_positions: subPositions,
    })
    .eq("id", id)
    .eq("team_id", teamId)
    .eq("is_deleted", false)
    .select("priority_rank, created_at")
    .single();

  if (error || !updatedPlayer) {
    return { message: "저장하지 못했습니다." };
  }

  revalidatePath("/players");
  revalidatePath("/players/priority");
  refresh();

  return {
    message: "저장했습니다.",
    success: true,
    player: {
      id,
      teamId,
      name,
      playerNumber,
      mainPosition,
      subPositions,
      priorityRank: updatedPlayer.priority_rank,
      createdAt: updatedPlayer.created_at,
      isDeleted: false,
    },
  };
}

export async function deletePlayer(
  _state: DeletePlayerState,
  formData: FormData,
): Promise<DeletePlayerState> {
  const playerId = z.string().uuid().safeParse(formData.get("id"));

  if (!playerId.success) {
    return { message: "선수 정보를 확인하지 못했습니다." };
  }

  const supabase = await createClient();
  const teamId = await requireCurrentTeamId();
  const { error } = await supabase
    .from("players")
    .update({ is_deleted: true })
    .eq("id", playerId.data)
    .eq("team_id", teamId);

  if (error) {
    return { message: "선수를 삭제하지 못했습니다." };
  }

  revalidatePath("/players");
  revalidatePath("/players/priority");
  refresh();

  return { message: "선수를 명단에서 삭제했습니다.", success: true };
}
