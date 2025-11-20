class Message < ApplicationRecord
  belongs_to :chat_room
  after_create_commit :broadcast_message

  private

  def broadcast_message
    ActionCable.server.broadcast(
      "chat_room_#{chat_room_id}",
      {
        id: id,
        content: content,
        user_name: user_name,
        room_id: chat_room_id,
        created_at: created_at
      }
    )
  end
end
